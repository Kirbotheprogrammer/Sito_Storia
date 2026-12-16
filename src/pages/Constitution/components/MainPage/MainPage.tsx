import '@/pages/Constitution/components/MainPage/MainPage.css'
import intro from "@/pages/Constitution/content/MainPage/1.txt?raw"
import { TextContent } from '@/components/shared/text/TextContent/TextContent'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import Image from '@/components/shared/media/Image/Image'
import art from "../../../../assets/articolo13e27-senza-bordi.png"

function MainPage(){
    return(
        <>
        <SectionHeader
          className="MainPageHeader"
          title="Articoli 13 e 27 della Costituzione"
          summary={<TextContent content={intro} className="section-header__summary" />}
          level={2}
        />
        <Image
        img={art}
        alt="Gli articoli 13 e 27 della Costituzione"
        className="constitution-articles-image" />
        </>
    )
}

export default MainPage