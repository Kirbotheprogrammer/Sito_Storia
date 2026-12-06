import Footer from "../../../../Footer/Footer"
import Tag from "../../../../tag/tag"
import Image from "../../../../Image/Image"
import "./Template.css"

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
TagTitle?: string
MaxId: number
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


export default function ArticleTemplate({MaxId, TagTitle, id, UlContent, Title, footerTitle, footerContent, TitleDiv, ContentDiv, TitleExample, ContentExample}: TemplateProps){
    return(
    <>
    <section className="SingleArticle">
    <div className="ArticleHeader">
        <Tag>{TagTitle}</Tag>
        <h1>{Title}</h1>
        <div className="ArticleButtons">
            <button id={id > 1 ? "active" : "not-active"}>Prev</button>
            <button id={id < MaxId ? "active" : "not-active"}>Next</button>
        </div>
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
    </section>
    </>
    )
}