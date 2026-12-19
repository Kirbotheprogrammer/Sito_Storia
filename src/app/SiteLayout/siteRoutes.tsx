import type { ReactNode } from 'react'
import First from '@/pages/OldRegime/OldRegimePage'
import Second from '@/pages/Beccaria/BeccariaPage'
import Third from '@/pages/Constitution/ConstitutionPage'
import Fourth from '@/pages/PrisonSystem/PrisonSystemPage'
import MoratoriumPage from '@/pages/Moratorium/MoratoriumPage'
import Seventh_Real from '@/pages/DeathPenaltyWorld/DeathPenaltyWorldPage'
import AmnestyPage from '@/pages/Amnesty/AmnestyPage'
import AntigonePage from '@/pages/Antigone/AntigonePage'
import GiulioRegeniPage from '@/pages/GiulioRegeni/GiulioRegeniPage'
import DeathPenaltyDayPage from '@/pages/DeathPenaltyDay/DeathPenaltyDayPage'
import NessunoTocchiCainoPage from '@/pages/NessunoTocchiCaino/NessunoTocchiCainoPage'
import oldRegimeImage from '@/assets/Regio.jpg'
import constitutionImage from '@/assets/Italiadiritti.jpg'
import prisonImage from '@/assets/Carcere_2.jpg'
import unImage from '@/assets/Dichiarazione.jpg'
import amnestyImage from '@/assets/Theforgottenprisoners.jpg'
import deathPenaltyImage from '@/assets/Condanna a morte.jpg'
import antigoneImage from '@/assets/Ilprocessogiusto.jpg'
import giulio from "../../assets/giulio.jpg"
import cesbec from "../../assets/beccary.jpg"


interface PageHeroContent {
  eyebrow: string
  title: string
  description: string
  image?: string
  imageAlt: string
  className?: string
}

export interface SiteRoute {
  path: string
  label: string
  element: ReactNode
  hero?: PageHeroContent
}

export const siteRoutes: SiteRoute[] = [
  {
    path: '/',
    label: 'Antico Regime',
    element: <First />,
    hero: {
      eyebrow: 'Istituzioni e disuguaglianze',
      title: 'La giustizia nell’Antico Regime',
      description: 'Un percorso tra ordini sociali, tribunali e trasformazioni del pensiero giuridico prima delle riforme illuministe.',
      image: oldRegimeImage,
      imageAlt: 'Immagine storica sull’Antico Regime',
    },
  },
  {
    path: '/second',
    label: 'Beccaria',
    element: <Second />,
    hero: {
      eyebrow: 'Pensiero illuminista',
      title: 'Cesare Beccaria e la riforma della giustizia',
      description: 'Le idee che hanno messo in discussione tortura, pena di morte e arbitrarietà del sistema penale.',
      image: cesbec,
      imageAlt: 'Immagine dedicata a Cesare Beccaria',
    },
  },
  {
    path: '/third',
    label: 'Costituzione',
    element: <Third />,
    hero: {
      eyebrow: 'Libertà personale e funzione della pena',
      title: 'Articoli 13 e 27 della Costituzione',
      description: 'Le garanzie costituzionali che tutelano la libertà personale e stabiliscono i principi della pena.',
      image: constitutionImage,
      imageAlt: 'Documento sui diritti e le garanzie costituzionali',
    },
  },
  {
    path: '/fourth',
    label: 'Carcere',
    element: <Fourth />,
    hero: {
      eyebrow: 'Diritti e realtà penitenziaria',
      title: 'Il sistema penitenziario italiano',
      description: 'Strutture, condizioni detentive e questioni attuali legate alla tutela della dignità delle persone.',
      image: prisonImage,
      imageAlt: 'Istituto penitenziario',
    },
  },
  {
    path: '/fifth',
    label: 'Moratoria ONU',
    element: <MoratoriumPage />,
    hero: {
      eyebrow: 'Assemblea generale delle Nazioni Unite',
      title: 'La moratoria del 2007',
      description: 'Il voto internazionale che ha chiesto una sospensione delle esecuzioni e aperto un confronto globale.',
      image: unImage,
      imageAlt: 'Assemblea delle Nazioni Unite',
    },
  },
  {
    path: '/sixth',
    label: 'Amnesty',
    element: <AmnestyPage />,
    hero: {
      eyebrow: 'Movimento globale per i diritti umani',
      title: 'Amnesty International',
      description: 'Le campagne e le attività di un’organizzazione impegnata nella difesa dei diritti umani.',
      image: amnestyImage,
      imageAlt: 'Immagine dedicata alla tutela dei diritti umani',
    },
  },
  {
    path: '/seventh',
    label: 'Pena di morte',
    element: <Seventh_Real />,
    hero: {
      eyebrow: 'Panorama internazionale',
      title: 'La pena di morte nel mondo',
      description: 'Dove è ancora prevista, come viene applicata e quali garanzie stabilisce il diritto internazionale.',
      image: deathPenaltyImage,
      imageAlt: 'Immagine sul tema della pena di morte',
    },
  },
  {
    path: '/eight',
    label: 'Antigone',
    element: <AntigonePage />,
    hero: {
      eyebrow: 'Diritti delle persone detenute',
      title: 'L’Associazione Antigone',
      description: 'Osservazione delle carceri, tutela dei diritti e iniziative per un sistema penale più giusto.',
      image: antigoneImage,
      imageAlt: 'Immagine sui diritti e il giusto processo',
    },
  },
  {
    path: '/nine',
    label: 'Giulio Regeni',
    element: <GiulioRegeniPage />,
    hero: {
      eyebrow: 'Verità e giustizia',
      title: 'Il caso Giulio Regeni',
      description: 'Una vicenda che richiama il valore dei diritti umani, della verità e della responsabilità delle istituzioni.',
      image: giulio,
      imageAlt: 'Immagine dedicata a Giulio Regeni',
    },
  },
  {
    path: '/giornata-mondiale-pena-di-morte',
    label: 'Giornata mondiale contro la pena di morte',
    element: <DeathPenaltyDayPage />,
  },
  {
    path: '/nessuno-tocchi-caino',
    label: 'Nessuno tocchi Caino',
    element: <NessunoTocchiCainoPage />,
    hero: {
      eyebrow: 'Giustizia senza vendetta',
      title: 'Associazione «Nessuno tocchi Caino»',
      description: 'Associazione nonviolenta e transnazionale per i diritti umani, l’abolizione della pena di morte e la riforma del sistema penale e penitenziario.',
      image: 'https://www.democraziacristianasicilia.it/wp-content/uploads/2022/02/ness-toc-caino-logo-bianco-350.png',
      imageAlt: 'Logo dell’Associazione Nessuno tocchi Caino',
      className: 'page-hero--ntc',
    },
  },
]
