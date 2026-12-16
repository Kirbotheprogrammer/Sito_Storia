import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence"
import { useState } from "react"
import "@/pages/GiulioRegeni/components/Regeni.css"
import TaggerDiv from "@/components/shared/text/TaggerDiv/TaggerDiv"
import LilCards from "@/components/shared/data/LilCards/LilCards"
interface Button{
    id: number
    id_string: string
    title: string
    description?: string
}

interface Sqc{
    tag: string[]
    title?: string
    desc?: string
    id: number
    infoboxTitle?: string
    infoboxDesc?: string[]
}

interface lilcards{
    Title: string
    desc: string
}

const cardsdata: lilcards[] = [
    {
       Title: "Sospetti di depistaggi",
       desc: "Le autorità egiziane fornirono diverse versioni dei fatti e ci furono sospetti di depistaggi, cioè tentativi di nascondere o ostacolare la verità." 
    },{
       Title: "Commissione d'inchiesta (2019)",
       desc: "Nel 2019 venne istituita una Commissione parlamentare d'inchiesta per approfondire il caso parallelamente alle indagini della Procura di Roma." 
    },{
       Title: "Ostacoli alle notifiche",
       desc: "Il processo incontrò numerosi ostacoli a causa della mancata collaborazione egiziana e delle difficoltà nel notificare agli imputati gli atti giudiziari." 
    },
]

const button : Button[] = [
    {
        id: 1,
        id_string: "2015",
        title: "La ricerca al Cairo",
    },
    {
        id: 2,
        id_string: "25 Gennaio - 3 Febbraio 2016",
        title: "Scomparsa e ritrovamento",
    },
    {
        id: 3,
        id_string: "Dal 2016",
        title: "Indagini e despistaggi",
    },
    {
        id: 4,
        id_string: "2019",
        title: "Inchiesta parlamentare",
    },
    {
        id: 5,
        id_string: "2024",
        title: "Dibattimento in aula",
    },
        {
        id: 6,
        id_string: "28 Settembre 2026",
        title: "Sentenza e stato attuale",
    },
]

const sqc : Sqc[] = [
    {
        tag: ["2015", "Il Cairo, Egitto"],
        title: "Lo studio sui sindacati dei venditori ambulanti",
        desc: "Giulio Regeni, giovane ricercatore italiano nato nel 1988 a Trieste e specializzato in studi politici ed economici all’Università di Cambridge (Inghilterra), nel 2015 si trovava al Cairo, in Egitto, per svolgere una ricerca sui sindacati dei venditori ambulanti.",
        id: 1,
        infoboxTitle: "Esito del 28 Settembre 2026",
        infoboxDesc: ["3 imputati condannati a 10 anni di reclusione.", "1 quarto imputato assolto.", "Il caso è ancora in corso."]
    },
    {
        tag: ["25 Gennaio - 3 Febbraio 2016", "Strada tra il Cairo e Alessandria"],
        title: "Sette giorni di prigionia e il ritrovamento del corpo",
        desc: "Il 25 gennaio 2016 Giulio scomparve improvvisamente al Cairo, suscitando subito la preoccupazione della famiglia e delle autorità italiane. Il 3 febbraio 2016 il suo corpo venne ritrovato lungo una strada tra il Cairo e Alessandria: gli esami medico-legali mostrarono che era stato sottoposto a torture molto gravi per circa sette giorni.",
        id: 2,
        infoboxTitle: "Esito del 28 Settembre 2026",
        infoboxDesc: ["3 imputati condannati a 10 anni di reclusione.", "1 quarto imputato assolto.", "Il caso è ancora in corso."]
    },
    {
        tag: ["Dal 2016", "Procura di Roma"],
        title: "Le accuse a quattro agenti dei servizi segreti egiziani", 
        desc: "Dopo il ritrovamento del corpo iniziarono le indagini delle autorità italiane ed egiziane, ma fin dall’inizio ci furono molti problemi nella collaborazione tra i due Paesi: le autorità egiziane fornirono diverse versioni dei fatti e ci furono sospetti di depistaggi per nascondere o ostacolare la verità. La Procura di Roma indagò su alcuni appartenenti ai servizi segreti egiziani, accusando quattro agenti di essere coinvolti nel rapimento, nelle torture e nell’uccisione di Giulio.",
        id: 3,
        infoboxTitle: "Esito del 28 Settembre 2026",
        infoboxDesc: ["3 imputati condannati a 10 anni di reclusione.", "1 quarto imputato assolto.", "Il caso è ancora in corso."]
    },
    {
        tag: ["2019", "Parlamento italiano"],
        title: "Istituzione della Commissione parlamentare d’inchiesta",
        desc: "Nel 2019 venne istituita anche una Commissione parlamentare d’inchiesta per approfondire il caso, ricostruire le responsabilità e fare luce sugli ostacoli incontrati nelle indagini internazionali.",
        id: 4,
        infoboxTitle: "Esito del 28 Settembre 2026",
        infoboxDesc: ["3 imputati condannati a 10 anni di reclusione.", "1 quarto imputato assolto.", "Il caso è ancora in corso."]
    },
    {
        tag: ["2024", "Corte d'assise di Roma"],
        title: "La ripresa del processo davanti alla Corte d’assise di Roma",
        desc: "Dopo numerosi ostacoli dovuti alla mancata collaborazione delle autorità egiziane e alle difficoltà nel notificare agli imputati gli atti giudiziari, nel 2024 il processo è ripreso davanti alla Corte d’assise di Roma.",
        id: 5,
        infoboxTitle: "Esito del 28 Settembre 2026",
        infoboxDesc: ["3 imputati condannati a 10 anni di reclusione.", "1 quarto imputato assolto.", "Il caso è ancora in corso."]
    },
        {
        tag: ["28 Settembre 2026", "Roma"],
        title: "Tre condanne a 10 anni di reclusione, un’assoluzione: caso ancora in corso",
        desc: "Il processo si è concluso il 28 settembre 2026 con la reclusione di 10 anni di tre imputati mentre il quarto è stato assolto. Ma il caso è ancora in corso e la famiglia di Giulio continua a chiedere tutta la verità e piena giustizia.",
        id: 6,
        infoboxTitle: "Esito del 28 Settembre 2026",
        infoboxDesc: ["3 imputati condannati a 10 anni di reclusione.", "1 quarto imputato assolto.", "Il caso è ancora in corso."]
    },
]

export default function Third(){
    const[Active, setActive] = useState(1)
    return(
        <>
        <Wrapper>
        <FirstPartDiv Title="Le indagini, i depistaggi e il processo a Roma"></FirstPartDiv>
        <div className="HeaderRegeni">
            <div className="ButtonsContainersVertical">
            {button.map((value =>
                <SecondButton onClick={()=>setActive(value.id)} real_id={Active} id_active={value.id} id={value.id_string} Title={value.title} Description={value.description}/>
            ))}
        </div>
        <div>
            {sqc.map((value =>
                 <TaggerDiv InfoboxTitle={value.infoboxTitle} InfoboxDetails={value.infoboxDesc} tag={value.tag} id={value.id} real_id={Active} desc={value.desc} title={value.title} />
            ))}


        </div>
        <div className="LilCards-Container">
            {cardsdata.map((value =>
            <LilCards Title={value.Title} Desc={value.desc} />
            ))}
        </div>
        </div>
    
        </Wrapper>
        </>
    )
}