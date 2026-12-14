# Sito Storia

Sito React + TypeScript + Vite. Le pagine sono isolate in `src/pages`, i componenti riutilizzabili in `src/components/shared` e le route in `src/app/SiteLayout/siteRoutes.tsx`.

## Mappa del progetto

```text
src/
├── app/SiteLayout/          layout generale, navigazione, intestazioni e route
├── assets/                  immagini condivise
├── components/shared/       componenti riutilizzabili
│   ├── data/                schede, statistiche e dati
│   ├── layout/              sezioni, wrapper, header e footer
│   ├── media/               immagini e icone
│   ├── SequenceControls/    controlli di sequenza
│   └── text/                tag e rendering/parsing del testo
├── pages/                   una cartella indipendente per ogni pagina
│   └── <Pagina>/
│       ├── <Pagina>Page.tsx punto d’ingresso della pagina
│       ├── components/      componenti e CSS usati solo da quella pagina
│       └── content/         testi .txt e dati .json specifici della pagina
├── App.tsx                  collega l’app al layout generale
├── App.css                  stili dell’app
└── index.css                stili globali
```

Le cartelle `content/` sono presenti quando una pagina usa testi o dati separati. I file `.txt` e `.json` non vanno messi dentro `components/`: questo mantiene il codice e i contenuti distinti. I nomi storici dei file di testo sono stati conservati per non alterarne i contenuti.

| Pagina | Dove trovare testi e dati |
|---|---|
| Beccaria | `src/pages/Beccaria/content/` (`Chapter/`, `First_Half/`, `Paper_text/`) |
| Costituzione | `src/pages/Constitution/content/` (`MainPage/`, `Article/Articles/13th/`, `Article/Articles/27th/`) |
| Giornata mondiale contro la pena di morte | `src/pages/DeathPenaltyDay/content/death-penalty-day.txt` |
| Pena di morte nel mondo | `src/pages/DeathPenaltyWorld/content/DeathPenaltyWorldContent/` |
| Moratoria ONU | `src/pages/Moratorium/content/Data.json` |
| Antico Regime | `src/pages/OldRegime/content/txt_files/` |
| Carcere | `src/pages/PrisonSystem/content/` (sottocartelle per parte) |

Le pagine non elencate qui hanno contenuti testuali direttamente nei componenti; per i nuovi contenuti usa sempre la cartella `content/` della pagina.

## Pagine e indirizzi

Per trovare una pagina, parti dalla colonna **File d’ingresso**. Le route e le etichette della navigazione sono definite in `src/app/SiteLayout/siteRoutes.tsx`.

| Indirizzo | Voce di navigazione | File d’ingresso |
|---|---|---|
| `/` | Antico Regime | `src/pages/OldRegime/OldRegimePage.tsx` |
| `/second` | Beccaria | `src/pages/Beccaria/BeccariaPage.tsx` |
| `/third` | Costituzione | `src/pages/Constitution/ConstitutionPage.tsx` |
| `/fourth` | Carcere | `src/pages/PrisonSystem/PrisonSystemPage.tsx` |
| `/fifth` | Moratoria ONU | `src/pages/Moratorium/MoratoriumPage.tsx` |
| `/sixth` | Amnesty | `src/pages/Amnesty/AmnestyPage.tsx` |
| `/seventh` | Pena di morte | `src/pages/DeathPenaltyWorld/DeathPenaltyWorldPage.tsx` |
| `/eight` | Antigone | `src/pages/Antigone/AntigonePage.tsx` |
| `/nine` | Giulio Regeni | `src/pages/GiulioRegeni/GiulioRegeniPage.tsx` |
| `/giornata-mondiale-pena-di-morte` | Giornata mondiale contro la pena di morte | `src/pages/DeathPenaltyDay/DeathPenaltyDayPage.tsx` |

## Dove modificare i testi

I testi sono file normali modificabili con qualsiasi editor. Per visualizzare un `.txt` come paragrafi, importalo con `?raw` e passalo al componente condiviso:

```tsx
import testo from '@/pages/NomePagina/content/testo.txt?raw'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'

<TextContent content={testo} />
```

Le righe vuote separano i paragrafi. Il renderer riconosce anche `**grassetto**` e `*corsivo*`.

Per testi divisi in campi nominati, usa il formato già adottato in `src/pages/DeathPenaltyDay/content/death-penalty-day.txt`:

```text
[hero.title]
Titolo della pagina

[hero.description]
Descrizione della pagina.
```

Importa il file e recupera i campi con le funzioni condivise:

```tsx
import source from '@/pages/NomePagina/content/testo.txt?raw'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import {
  getTextField,
  parseTextFields,
} from '@/components/shared/text/TextContent/textFields'

function NuovaPaginaPage() {
  const fields = parseTextFields(source)

  return (
    <>
      <h1>{getTextField(fields, 'hero.title')}</h1>
      <TextContent content={getTextField(fields, 'hero.description')} />
    </>
  )
}
```

Ogni campo deve avere un nome univoco tra parentesi quadre e un testo non vuoto. Se un campo è duplicato o manca, il parser segnala l’errore invece di mostrare contenuti incompleti.

## Aggiungere una pagina

1. Crea `src/pages/NuovaPagina/`.
2. Crea `NuovaPaginaPage.tsx` come componente principale della pagina.
3. Metti in `components/` le parti e i CSS usati solo da questa pagina; metti in `content/` i suoi `.txt` e `.json`.
4. Riutilizza da `src/components/shared/` i wrapper, gli header, le schede, le immagini e i controlli già presenti.
5. Se la pagina ha contenuti testuali separati, importali con `?raw`; usa `TextContent` per i paragrafi e `parseTextFields`/`getTextField` per i campi nominati.
6. Aggiungi l’import della pagina e una voce `{ path, label, element }` a `siteRoutes` in `src/app/SiteLayout/siteRoutes.tsx`. Il campo `hero` è facoltativo.
7. Avvia `npm run dev`, visita la nuova route e controlla che layout e immagini siano corretti.

Usa l’alias `@/` per gli import da `src`. Mantieni ogni componente specifico nella propria pagina; spostalo in `components/shared/` solo quando è davvero riutilizzato da più pagine.

## Comandi

```sh
npm run dev
npm run build
npm run lint
```
