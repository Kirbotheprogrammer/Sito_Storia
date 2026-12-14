
export type CountryInfo = {
  situation: string;
  methods: string;
  crimes: string;
};

export const COUNTRY_DATA: Record<string, CountryInfo> = {
  USA: {
    situation: "47 persone giustiziate nel 2025",
    methods: "Iniezione letale, fucilazione, asfissia con gas azoto.",
    crimes: "Omicidio volontario grave o aggravato, tradimento, spionaggio.",
  },
  CHN: {
    situation: "Migliaia di esecuzioni (il numero esatto non è conosciuto)",
    methods: "Iniezione letale, fucilazione.",
    crimes: "Omicidio, terrorismo, traffico di droga, gravi forme di corruzione e determinati reati economici.",
  },
  IRN: {
    situation: "Almeno 2.159 persone giustiziate nel 2025",
    methods: "Impiccagione, fucilazione.",
    crimes: "Omicidio, terrorismo, traffico di droga, determinati casi di stupro.",
  },
  SAU: {
    situation: "Almeno 356 persone giustiziate nel 2025.",
    methods: "Decapitazione (spada), fucilazione.",
    crimes: "Omicidio, terrorismo, traffico di droga, determinati casi di stupro.",
  },
  YEM: {
    situation: "Almeno 51 persone giustiziate nel 2025",
    methods: "Fucilazione.",
    crimes: "Omicidio, terrorismo, alcuni rapporti sessuali consensuali considerati illegali anche fuori dal matrimonio.",
  },
  IRQ: {
    situation: "Almeno 7 persone giustiziate nel 2026 (dato 2025 non verificato)",
    methods: "Impiccagione.",
    crimes: "Omicidio volontario, terrorismo, attentati.",
  },


  ITA: {
    situation: "Abolita per tutti i reati (dal 1948 - Articolo 27 della Costituzione italiana).",
    methods: "Nessuno.",
    crimes: "Nessuno.",
  },
  
  AFG: {
    situation: "Almeno 7 persone giustiziate nel 2025",
    methods: "Fucilazione.",
    crimes: "Omicidio, terrorismo, offese alla religione (blasfemia e apostasia).",
  },

  PRK: {
    situation: "Informazioni non rese pubbliche dal governo",
    methods: "Fucilazione.",
    crimes: "Reati politici, tradimento, reati economici e traffico di droga.",
  },

  VNM :{     
    situation: "Esecuzioni registrate nel 2025 (cifre non rese pubbliche)",
    methods: "Iniezione letale.",
    crimes: "Omicidio, traffico di droga, reati gravi.",
  },

  SOM : {     
    situation: "17 Esecuzioni registrate nel 2025",
    methods: "Fucilazione.",
    crimes: "Omicidio, terrorismo, reati militari.",
  },

  SSD : {
    situation: "1 Esecuzione registrata nel 2025",
    methods: "Impiccagione.",
    crimes: "Omicidio aggravato, reati gravi.",
  },

  JPN : {
    situation: "1 Esecuzione registrata nel 2025",
    methods: "Impiccagione.",
    crimes: "Omicidio volontario grave o plurimo.",
  },

  SGP : {
    situation: "17 Esecuzioni registrate nel 2025",
    methods: "Impiccagione.",
    crimes: "Omicidio, traffico di droga, terrorismo.",
  },

  IND : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Impiccagione (prevista dalla legge).",
    crimes: "Omicidio aggravato, terrorismo, determinati casi di stupro.",
  },

  PAK : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Impiccagione (prevista dalla legge).",
    crimes: "Omicidio, terrorismo, determinati casi di stupro, offese alla religione (blasfemia).",
  },

  EGY : {
    situation: "23 Esecuzioni registrate nel 2025",
    methods: "Impiccagione.",
    crimes: "Omicidio, terrorismo, reati contro lo Stato.",
  },

  NGA : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Impiccagione, fucilazione (previste dalla legge).",
    crimes: "Omicidio, terrorismo, tradimento.",
  },

  SDN : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Impiccagione (prevista dalla legge).",
    crimes: "Omicidio, reati contro lo Stato.",

  },

  UGA : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Impiccagione (prevista dalla legge)",
    crimes: "Omicidio aggravato, terrorismo, tradimento.",

  },

  ETH : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Fucilazione (prevista dalla legge)",
    crimes: "Omicidio aggravato, tradimento, reati gravi.",

  },

  LBY : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Fucilazione (prevista dalla legge)",
    crimes: "Omicidio, terrorismo, reati contro lo Stato.",

  },

  CUB : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Fucilazione (prevista dalla legge)",
    crimes: "Omicidio aggravato, terrorismo, spionaggio.",
  },
  
  BLR  : {
    situation: "0 Esecuzioni registrate nel 2025",
    methods: "Fucilazione",
    crimes: "Omicidio aggravato, terrorismo, alto tradimento.",
  },

  BRA : {
    situation: "Abolita per i reati comuni",
    methods: "Prevista solo per reati militari o in tempo di guerra",
    crimes: "Reati militari o commessi durante una guerra.",

  },

  CHL : {
    situation: "Abolita per i reati comuni",
    methods: "Prevista solo in situazioni eccezionali",
    crimes: "Reati militari o commessi durante una guerra.",

  },
  PER  : {
    situation: "Abolita per i reati comuni",
    methods: "Prevista solo in situazioni eccezionali",
    crimes: "Reati militari o commessi durante una guerra.",

  },
  ISR   : {
    situation: "Abolita per i reati comuni",
    methods: "Prevista solo in situazioni eccezionali",
    crimes: "Reati militari o commessi durante una guerra.",

  },

  ZWE : {
    situation: "Abolita per i reati comuni",
    methods: "Prevista solo in situazioni eccezionali",
    crimes: "Reati militari o commessi durante una guerra.",

  },

  LBN  : {
    situation: "Abolita completamente nell'agosto 2026",
    methods: "Nessuno",
    crimes: "Nessuno: abolizione completa.",

  },

  BFA : {
    situation: "Reintrodotta nell'ottobre 2026 per alcuni reati",
    methods: "Prevista nuovamente dall'ottobre 2026",
    crimes: "Alcuni reati reintrodotti nell'ottobre 2026.",

  }

};