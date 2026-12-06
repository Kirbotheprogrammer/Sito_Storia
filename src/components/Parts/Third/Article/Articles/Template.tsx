import Footer from "../../../../Footer/Footer"
import tag from "../../../../tag/tag"
import Image from "../../../../Image/Image"


interface TemplateProps{
id: number
Title?: string,
footerContent?: string,
footerTitle?: string,
TitleDiv?: string
ContentDiv?: string
UlContent?: Array<String>
TitleExample?: string
ContentExample?: string
}

function LiGenerator({ UlContent }: TemplateProps) {
  return (
    <>
      {UlContent?.map((content, index) => (
        <li key={index}>{content}</li>
      ))}
    </>
  );
}


export default function ArticleTemplate({id, UlContent, Title, footerTitle, footerContent, TitleDiv, ContentDiv, TitleExample, ContentExample}: TemplateProps){
    return(
    <>
    <div>
        <tag />
        <p>{Title}</p>
        <div>
            <button>Prev</button>
            <button>Next</button>
        </div>
        <Footer title={footerTitle} color="red">{footerContent}</Footer>
        <Image alt={`articolo ${id}`} />
        <div>
            <h3>{TitleDiv}</h3>
            <p>{ContentDiv}</p>
            <ul className="different">
                <LiGenerator id={id} UlContent={UlContent} ></LiGenerator>
            </ul>
        </div>
        <div className="Examples">
            <h3>{TitleExample}</h3>
            <p>{ContentExample}</p>
        </div>
    </div>
    </>
    )
}