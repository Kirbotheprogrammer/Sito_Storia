import Image from "@/components/shared/media/Image/Image"
import "@/pages/Amnesty/components/First/first.css"
import TagContainer from "@/components/shared/text/TagsContainer/TagsContainer"
import img1 from "@/assets/Theforgottenprisoners.jpg"
import img2 from "@/assets/Rispettoedignità.jpg"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"

interface FirstProps {
    Tags: string[];
}

const Data: FirstProps = {
    Tags: ["Governi", "Ideologie politiche", "Interessi economici", "Credi religiosi"],
}

export default function First() {
    return (
        <div className="ArticlesAmnesty">
            <div className="AmenstyArticle">
                <h3>Nascita e origini</h3>
                <p><FormattedText content="L’organizzazione nacque a Londra il 28 maggio 1961. Quando, Peter Benenson, in collaborazione con Eric Baker e Sean MacBride, pubblicarono un appello nel quotidiano chiamato “The Observer” che prese il nome di “The Forgotten Prisoners”: rivolto alla liberazione dei prigionieri politici." /></p>
                <Image alt="?" img={img1}/>
            </div>

            <div className="AmenstyArticle">
                <h3>Modo d’azione e punto di riferimento</h3>
                <p><FormattedText content="Le azioni di Amnesty International si fondano sulla totale indipendenza da:" /></p>
                <TagContainer Tags={Data.Tags} />
                <p><FormattedText content="Il principale punto di riferimento, oltre ad essere uno degli scopi di Amnesty a farne conoscere i contenuti e garantirne il rispetto universale, è la Dichiarazione universale dei diritti umani: adottata dall’Assemblea Generale delle Nazioni Unite il 10 dicembre 1948." /></p>
                <Image alt="?" img={img2}/>
            </div>
        </div>
    )
}
