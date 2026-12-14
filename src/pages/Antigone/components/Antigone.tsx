import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import DirButtonSqc from "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSequence"
import SecondButton from "@/components/shared/SequenceControls/SecondButton/SecondButton"
import { useState } from "react"
import Wrapper from "@/components/shared/layout/ContentWrapper/ContentWrapper"
import List from "@/components/shared/data/List/List"
import "@/pages/Antigone/components/Antigone.css"
import Image from "@/components/shared/media/Image/Image"
import LilCards from "@/components/shared/data/LilCards/LilCards"
import First from "@/pages/Antigone/components/Part2"
import Footer from "@/components/shared/layout/Footer/Footer"
import Polisportiva from "@/pages/Antigone/components/Polisportiva"
import Icon from "@/components/shared/media/Icon/Icon"

interface AntigoneProps{
    Title: string,
    ButtonText: string,
    TitleFooter1: string,
    Footer1: string,
    id: number
}

interface Cards{
    Title: string,
    Description: string,
}

const data : AntigoneProps[] = [
{
    Title: "test",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 1
},
{
    Title: "test1",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 2
},
{
    Title: "test2",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 3
},
{
    Title: "test3",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 4
},
{
    Title: "test4",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 5
},
{
    Title: "test5",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 6
},
{
    Title: "test6",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id: 7
},
{
    Title: "test7",
    ButtonText: "Test",
    TitleFooter1: "test",
    Footer1: "test3",
    id:8
}
]

const ListData = [
    "Test1",
    "Test2",
    "Test3",
    "Test1",
    "Test2",
    "Test3"
]

const Card : Cards[] = [
    {
        Title: "Test",
        Description: "Alle campagne di Antigone si devono le leggi introduttive del Garante nazionale delle persone private della libertà e del crimine di tortura nel Codice penale italiano."
    },
    {
        Title: "Test",
        Description: "Campagna portata avanti negli anni contro la pena perpetua a tutela dei principi costituzionali."
    },
    {
        Title: "Test",
        Description: "Presentazione di migliaia di ricorsi alla Corte europea dei diritti dell’uomo a difesa della dignità dei detenuti."
    }
]

export default function Antigone(){
    const[Active, setActive] = useState(1)

    return(
        <>
        <section className="Articles">
        <FirstPartDiv Title="L'Associazione Antigone" >test</FirstPartDiv>
    <div className="ButtonsContainers">
    {data.map((value => 
    <SecondButton onClick={()=>setActive(value.id)} real_id={Active} id_active={value.id} id={`${value.ButtonText}`}  />
    ))}
    </div>
    <div>

    {data.map((value =>
        <DirButtonSqc 
        content={value.Footer1} 
        Title1={value.TitleFooter1}  
        Title={value.Title} 
        Active={Active} 
        RealNumber={value.id} 
        alt="Sovraffollamento e condizioni delle celle" >
        </DirButtonSqc>

    ))}

    
    </div>
    <div className="AntigoneWrap">
    <Wrapper>
    <FirstPartDiv Title="Attività, advocacy e campagne storiche"></FirstPartDiv>
    <div className="ListAntigone">
    <div className="antigone-activities">
    <div className="antigone-activities__list">
    <List Title="Ambiti operativi dell'Associazione" data={ListData} type2={<Icon name="check" color="var(--color-accent)" size={18} />} />
    </div>
    <h4>Risultati</h4>
    <div className="CardContainerAntigone">
        {Card.map((value =>
            <LilCards key={value.Title} Title={value.Title} Desc={value.Description} />
        ))}
    </div>
    </div>
    </div>
    </Wrapper>
    <Image alt="Immagine da aggiungere: attività e campagne dell’Associazione Antigone" />
    </div>
    <div className="AntigoneWrap">
    <First />
    </div>

    <div className="AntigoneWrap">
    <Wrapper>
    <div className="AntigoneCopy">
    <FirstPartDiv Title="Il Difensore civico e l'impegno nei processi">test test</FirstPartDiv>
    </div>
    <Footer color="var(--color-accent)">
        <h2>test</h2>
        <p>Antigone è coinvolta in diversi procedimenti penali che hanno per oggetto violenze, torture, abusi, maltrattamenti o decessi avvenuti in vari istituti penitenziari del Paese, nonché in procedimenti dinanzi alla Corte Europea dei Diritti dell'Uomo.</p>
        <LilCards Title={"Carcere di Santa Maria Capua Vetere (6 aprile 2020 – Febbraio 2022)"} Desc={"Ho il cancro alla prostata Ho il cancro alla prostata Ho il cancro alla prostata Ho il cancro alla prostata v"}></LilCards>
    </Footer>
    </Wrapper>
    <Image alt="Immagine da aggiungere: tutela dei diritti nelle carceri italiane" />
    </div>

<div className="AntigoneWrap">
  <Wrapper>
    <div className="AntigoneCopy">
      <FirstPartDiv Title="Cultura, comunicazione e progetti sociali">
        test test
      </FirstPartDiv>
    </div>

    <div className="LilCardsColumn">
      <LilCards
        Title={"La rivista «Antigone»"}
        Desc={
          "Dal gennaio del 2006 l'Associazione pubblica la rivista di critica del sistema penale e penitenziario «Antigone», sotto la direzione scientifica del prof. Claudio Sarzotti dell'Università di Torino."
        }
      />
      <LilCards
        Title={"Jailhouse Rock"}
        Desc={"Descrizione del progetto Jailhouse Rock..."}
      />
    </div>

    <Image alt="Immagine da aggiungere: progetti culturali e sociali di Antigone" />
  </Wrapper>
  <Polisportiva />
</div>

        </section>
        </>
    )
}