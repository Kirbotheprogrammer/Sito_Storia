import '@/pages/Beccaria/components/Chapter.css'
import Structure from "@/pages/Beccaria/components/Structure"
import first from "@/pages/Beccaria/content/Chapter/3/1.txt?raw"

function Chapter_3(){
    const Data = [first, "Contratto sociale ed efficacia: lo Stato non ha il diritto di togliere la vita ai cittadini; una pena detentiva certa e prolungata dissuade dal crimine molto più dello spettacolo della pena capitale."]
    return(
        <>
        <Structure Title={"DELLA PENA DI MORTE - CONTRATTO SOCIALE ED EFFICACIA"} id={"XXVIII"} first_paragraph = {Data[0]} second_paragraph={Data[1]}></Structure>
        </>
    )

}

export default Chapter_3