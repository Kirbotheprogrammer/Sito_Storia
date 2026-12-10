import FirstPartDiv from "../Parts/Fourth/First_Part/FirstPartDiv"
import DirButtonSqc from "../Parts/Fourth/Fourth_Part/DirButtonSequence/DirButtonSequence"
import SecondButton from "../Parts/Fourth/Fourth_Part/SecondButton/SecondButton"
import { useState } from "react"
import Wrapper from "../Parts/First/ThirdPartWrapper/ThirdPartWrapper"
import List from "../List/List"
import "./Antigone.css"
import Image from "../Image/Image"
import LilCards from "../LilCards/LilCards"
import First from "./Part2"
import Footer from "../Footer/Footer"
import Polisportiva from "./Polisportiva"

interface AntigoneProps{
    Title: string,
    ButtonText: string,
    TitleFooter1: string,
    Footer1: string,
    id: number
}

interface Cards{
    Title: String,
    Description: String,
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

const Image_Id = [
    {
        Src: "cancro"
    },
    {
        Src: "cancro"
    },   
    {
        Src: "cancro"
    },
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
    <div style={{display: "grid", gap: "25px"}}>
    <div style={{border: "1px solid rgba(128, 128, 128, 0.397)", padding: "25px"}}>
    <List Title="Ambiti operativi dell'Associazione" data={ListData} type2={<svg color="rgb(136 19 55)" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-amber-600 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>} />
    </div>
    <h4>Risultati</h4>
    <div className="CardContainerAntigone">
        {Card.map((value =>
            <LilCards Title={value.Title} Desc={value.Description} />
        ))}
    </div>
    </div>
    </div>
    </Wrapper>
    <Image img={Image_Id[0]}></Image>
    </div>
    <div className="AntigoneWrap">
    <First />
    </div>

    <div className="AntigoneWrap">
    <Wrapper>
    <div className="BitchICallThisClassB2">
    <FirstPartDiv Title="Il Difensore civico e l'impegno nei processi">test test</FirstPartDiv>
    </div>
    <Footer color="red">
        <h1>test</h1>
        <p>Antigone è coinvolta in diversi procedimenti penali che hanno per oggetto violenze, torture, abusi, maltrattamenti o decessi avvenuti in vari istituti penitenziari del Paese, nonché in procedimenti dinanzi alla Corte Europea dei Diritti dell'Uomo.</p>
        <LilCards Title={"Carcere di Santa Maria Capua Vetere (6 aprile 2020 – Febbraio 2022)"} Desc={"Ho il cancro alla prostata Ho il cancro alla prostata Ho il cancro alla prostata Ho il cancro alla prostata v"}></LilCards>
    </Footer>
    </Wrapper>
    <Image img={Image_Id[1]} ></Image>
    </div>

<div className="AntigoneWrap">
  <Wrapper>
    <div className="BitchICallThisClassB2">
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

    <Image img={Image_Id[2]} />
  </Wrapper>
  <Polisportiva />
</div>

        </section>
        </>
    )
}