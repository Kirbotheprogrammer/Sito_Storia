import { useEffect, useRef, useState } from 'react';
import {
  Map as LeafletMap,
  TileLayer,
  GeoJSON,
  DomEvent,
  type GeoJSONOptions,
  type Layer,
  type Path,
  type LeafletMouseEvent,
} from 'leaflet';
import 'leaflet/dist/leaflet.css';

import { COUNTRY_DATA } from "./WorldMap/CountryData";

const WORLD_GEOJSON_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson';

const popupEmphasisTerms = [
  'giustiziate',
  'esecuzioni',
  'iniezione letale',
  'fucilazione',
  'asfissia con gas azoto',
  'impiccagione',
  'decapitazione',
  'omicidio',
  'terrorismo',
  'traffico di droga',
  'tradimento',
  'spionaggio',
  'reati politici',
  'reati economici',
  'reati militari',
  'reati gravi',
  'reati contro lo Stato',
  'blasfemia',
  'apostasia',
  'corruzione',
  'stupro',
  'abolita',
  'nessuno',
  'non è conosciuto',
  'non rese pubbliche',
]
const popupEmphasisLookup = new Set(popupEmphasisTerms.map((term) => term.toLocaleLowerCase()))
const popupEmphasisPattern = new RegExp(
  `(${popupEmphasisTerms.sort((left, right) => right.length - left.length).join('|')}|\\d[\\d.,]*)`,
  'gi',
)

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character]
  })
}

function formatPopupText(text: string) {
  return text
    .split(popupEmphasisPattern)
    .map((part) => {
      const escapedPart = escapeHtml(part)
      const isNumber = /^\d[\d.,]*$/.test(part)
      return popupEmphasisLookup.has(part.toLocaleLowerCase()) || isNumber
        ? `<strong>${escapedPart}</strong>`
        : escapedPart
    })
    .join('')
}

const getCountryName = (feature: any) => {
  if (!feature || !feature.properties) return 'Paese sconosciuto';
  return feature.properties.NAME_IT || feature.properties.NAME || 'Paese sconosciuto';
};

const getCountryId = (feature: any) => {
  return feature.properties?.ISO_A3 || feature.properties?.ADM0_A3 || 'N/D';
};

const RED_COUNTRIES = new Set([
  'AFG', 'ATG', 'BHS', 'BHR', 'BGD', 'BRB', 'BLR', 'BLZ', 'BWA', 'CHN',
  'COM', 'COD', 'CUB', 'DMA', 'EGY', 'ETH', 'GMB', 'GUY', 'IND', 'IDN',
  'IRN', 'IRQ', 'JAM', 'JPN', 'JOR', 'KWT', 'LBN', 'LSO', 'LBY', 'MYS',
  'MMR', 'NGA', 'PRK', 'OMN', 'PAK', 'PSE', 'QAT', 'SAU', 'SGP', 'SOM',
  'SSD', 'SDN', 'SYR', 'TWN', 'THA', 'TTO', 'UGA', 'ARE', 'USA', 'VNM',
  'YEM'
]);

const YELLOW_COUNTRIES = new Set([
  'BRA', 'BFA', 'CHL', 'SLV', 'GNQ', 'GTM', 'ISR', 'PER', 'ZWE'
]);

const getBaseStyle = (feature: any) => {
  const id = getCountryId(feature);
  
  if (RED_COUNTRIES.has(id)) {
    return { color: '#a10000', fillColor: '#ff4d4d', fillOpacity: 0.7, weight: 1 };
  }
  if (YELLOW_COUNTRIES.has(id)) {
    return { color: '#a17f00', fillColor: '#ffdb4d', fillOpacity: 0.7, weight: 1 };
  }
  return { color: '#339933', fillColor: '#66cc66', fillOpacity: 0.5, weight: 1 };
};

export function setupMap(
  map: LeafletMap,
  geoJsonData: any,
  onCountrySelect: (feature: any) => void,
  onCountryHover: (feature: any) => void,
  geoJsonOptions?: GeoJSONOptions
) {
  const cartoKey = 'cb1_5l4k_1_11ba489703220fca78b33b8e';

  const baseLayer = new TileLayer(
    `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoKey}`,
    {
      attribution: '© OpenStreetMap, © CARTO',
      subdomains: 'abcd',
      maxZoom: 20,
    }
  ).addTo(map);

  const geojson = new GeoJSON(geoJsonData, { style: getBaseStyle, ...geoJsonOptions }).addTo(map);

  let selectedLayer: (Path & { feature?: any }) | null = null;

  const deselectCurrent = () => {
    if (selectedLayer) {
      selectedLayer.setStyle(getBaseStyle(selectedLayer.feature));
      selectedLayer.closePopup();
      selectedLayer = null;
      onCountrySelect(null);
    }
  };

  map.on('click', () => {
    deselectCurrent();
  });

  geojson.eachLayer((layer: Layer) => {
    const anyLayer = layer as Path & { feature?: any };
    if (!anyLayer.feature) return;

    const countryName = getCountryName(anyLayer.feature);
    const countryIso = getCountryId(anyLayer.feature);
    
    const data = COUNTRY_DATA[countryIso];

    // LOGICA PER FAR BRILLARE I PAESI CON DATI
    if (data) {
      const pathElement = anyLayer.getElement();
      if (pathElement) {
        pathElement.classList.add('glowing-country');
      }
    }

    const status = RED_COUNTRIES.has(countryIso) 
      ? 'Pena di morte mantenuta' 
      : YELLOW_COUNTRIES.has(countryIso) 
        ? 'Abolita per reati comuni' 
        : 'Abolita per tutti i reati';

    anyLayer.bindPopup(`
      <div style="min-width: 280px; font-family: sans-serif;">
        <h1 style="margin: 0 0 10px 0; font-size: 20px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">${escapeHtml(countryName)}</h1>
        
        <div style="margin-bottom: 10px;">
          <h2 style="margin: 0 0 2px 0; font-size: 14px; color: #333;">Situazione ed esecuzioni (2025–2026)</h2>
          <p style="margin: 0; font-size: 13px;">${formatPopupText(data ? data.situation : 'Dati non disponibili')}</p>
        </div>

        <div style="margin-bottom: 10px;">
          <h2 style="margin: 0 0 2px 0; font-size: 14px; color: #333;">Metodi documentati / previsti</h2>
          <p style="margin: 0; font-size: 13px;">${formatPopupText(data ? data.methods : 'Dati non disponibili')}</p>
        </div>

        <div style="margin-bottom: 15px;">
          <h2 style="margin: 0 0 2px 0; font-size: 14px; color: #333;">Reati per cui è prevista</h2>
          <p style="margin: 0; font-size: 13px;">${formatPopupText(data ? data.crimes : 'Dati non disponibili')}</p>
        </div>
      </div>
    `);

    anyLayer.on('click', (e: LeafletMouseEvent) => {
      DomEvent.stopPropagation(e); 

      if (selectedLayer === anyLayer) {
        deselectCurrent();
      } else {
        deselectCurrent(); 
        
        anyLayer.setStyle({ weight: 3, color: '#000000' });
        anyLayer.bringToFront();
        selectedLayer = anyLayer;
        
        anyLayer.openPopup(e.latlng);
        
        onCountrySelect(anyLayer.feature);
      }
    });

    anyLayer.on('mouseover', () => {
      if (selectedLayer !== anyLayer) {
        anyLayer.setStyle({ weight: 2, color: '#333333' });
      }
      onCountryHover(anyLayer.feature);
    });

    anyLayer.on('mouseout', () => {
      if (selectedLayer === anyLayer) {
        anyLayer.setStyle({ weight: 3, color: '#000000' });
      } else {
        anyLayer.setStyle(getBaseStyle(anyLayer.feature));
      }
      onCountryHover(selectedLayer ? selectedLayer.feature : null);
    });
  });

  return { baseLayer, geojson };
}

export default function SeventhPart() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  
  const [geoJsonData, setGeoJsonData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [, setSelectedCountry] = useState<any>(null);
  const [, setHoveredCountry] = useState<any>(null);

  useEffect(() => {
    fetch(WORLD_GEOJSON_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Errore nel recupero dei dati');
        return res.json();
      })
      .then((data) => {
        setGeoJsonData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Impossibile caricare i confini dei paesi.');
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || !geoJsonData) return;

    const map = new LeafletMap(mapContainerRef.current).setView([20, 0], 2);
    
    setupMap(map, geoJsonData, setSelectedCountry, setHoveredCountry);

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(mapContainerRef.current);

    return () => {
      ro.disconnect();
      map.remove();
    };
  }, [geoJsonData]);

  return (
    <div className="world-map-stage">
      {isLoading && (
        <div className="world-map-status">
          <h2>Caricamento mappa del mondo...</h2>
        </div>
      )}
      
      {error && (
        <div className="world-map-status world-map-status--error" role="alert">
          <h2>{error}</h2>
        </div>
      )}

      <div ref={mapContainerRef} className="world-map-canvas" />
    </div>
  );
}