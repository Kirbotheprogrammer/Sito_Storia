import SeventhCard from "@/pages/OldRegime/components/Seventh/SeventhCard"
import "@/pages/OldRegime/components/Seventh/SeventhCard.css"
import FirstPartDiv from "@/components/shared/layout/ContentSection/SectionBlock"
import first from "@/pages/OldRegime/content/txt_files/CardFirstS.txt?raw"
import second from "@/pages/OldRegime/content/txt_files/CardSecondS.txt?raw"
import third from "@/pages/OldRegime/content/txt_files/CardThirdS.txt?raw"

function Seventh(){
    return(
        <>
        <FirstPartDiv Title="Dal riformismo illuminista al crollo dell’Antico Regime" />
        <div className="CardWrapperSeven">
            
        <SeventhCard year={1764} type="MANIFESTO" title="Dei delitti e delle pene">{first}</SeventhCard>
        <SeventhCard year={1786} type="PRIMATO MONDIALE" title="Codice Leopoldino">{second}</SeventhCard>
        <SeventhCard CustomColor="rgb(122 46 58)" year={1789} type="SVOLTA EPOCALE" title=" Rivoluzione francese">{third}</SeventhCard>
        </div>
        </>
    )
}

export default Seventh