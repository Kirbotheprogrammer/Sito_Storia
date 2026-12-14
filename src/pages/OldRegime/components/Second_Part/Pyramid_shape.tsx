import type { KeyboardEvent, ReactNode } from 'react'
import "@/pages/OldRegime/components/Second_Part/Pyramid.css"

interface Pyramid_shapeProps {
  OnHover: (tierId: number) => void;
  children?: ReactNode;
  id: number | null;
}

interface TierData {
  tierId: number;
  dataTier: string;
  ariaLabel: string;
  points: string;
  fill: string;
  title: string;
  titleY: number;
  titleFill: string;
  titleSize: number;
  subtitle: string;
  subtitleY: number;
  subtitleFill: string;
  subtitleSize: number;
  subtitleWeight?: number;
  subline?: string;
}

const PYRAMID_TIERS: TierData[] = [
  {
    tierId: 1,
    dataTier: 'clero',
    ariaLabel: 'Primo Ordine: Clero',
    points: '450,12 310,132 590,132',
    fill: '#7A2E3A',
    title: '1° CLERO',
    titleY: 86,
    titleFill: '#E2BE73',
    titleSize: 20,
    subtitle: '~0,5% • Foro riservato',
    subtitleY: 112,
    subtitleFill: '#FFFFFF',
    subtitleSize: 13.5,
  },
  {
    tierId: 2,
    dataTier: 'nobilta',
    ariaLabel: 'Secondo Ordine: Nobiltà',
    points: '300,140 600,140 735,262 165,262',
    fill: '#1E3246',
    title: '2° NOBILTÀ (~1,5%)',
    titleY: 186,
    titleFill: '#E2BE73',
    titleSize: 21,
    subtitle: 'Giudizio tra pari • Esenzione tortura',
    subtitleY: 214,
    subtitleFill: '#F6F7F9',
    subtitleSize: 14.5,
    subline: 'Decapitazione («morte onorevole»)',
  },
  {
    tierId: 3,
    dataTier: 'terzostato',
    ariaLabel: 'Terzo Ordine: Terzo Stato',
    points: '155,270 745,270 885,408 15,408',
    fill: '#E2BE73',
    title: '3° TERZO STATO (~98% popolazione)',
    titleY: 324,
    titleFill: '#1E3246',
    titleSize: 23,
    subtitle: 'Tribunali ordinari • Tortura istruttoria • Galera e pene infamanti',
    subtitleY: 356,
    subtitleFill: '#1E293B',
    subtitleSize: 15.5,
    subtitleWeight: 600,
  },
];

function Pyramid_shape({ OnHover, id, children }: Pyramid_shapeProps) {
  const activateWithKeyboard = (event: KeyboardEvent<SVGGElement>, tierId: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      OnHover(tierId)
    }
  }

  return (
    <svg
      viewBox="0 0 900 420"
      preserveAspectRatio="xMidYMid meet"
      className="AR-PyramidSvg"
      role="img"
      aria-label="Piramide dei Tre Ordini dell'Antico Regime"
    >
      {PYRAMID_TIERS.map((tier) => (
        <g
          key={tier.dataTier}
          className="pyramid-tier"
          data-tier={tier.dataTier}
          tabIndex={0}
          role="button"
          aria-label={tier.ariaLabel}
          onMouseEnter={() => OnHover(tier.tierId)}
          onFocus={() => OnHover(tier.tierId)}
          onClick={() => OnHover(tier.tierId)}
          onKeyDown={(event) => activateWithKeyboard(event, tier.tierId)}
          data-active={id === tier.tierId}
        >
          <polygon
            points={tier.points}
            fill={tier.fill}
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <text
            x="450"
            y={tier.titleY}
            textAnchor="middle"
            fill={tier.titleFill}
            fontFamily="Source Serif 4, Georgia, serif"
            fontSize={tier.titleSize}
            fontWeight="700"
          >
            {tier.title}
          </text>
          <text
            x="450"
            y={tier.subtitleY}
            textAnchor="middle"
            fill={tier.subtitleFill}
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize={tier.subtitleSize}
            fontWeight={tier.subtitleWeight}
          >
            {tier.subtitle}
            {tier.subline && (
              <tspan x="450" dy="20">
                {tier.subline}
              </tspan>
            )}
          </text>
        </g>
      ))}

      {children}
    </svg>
  );
}

export default Pyramid_shape;
