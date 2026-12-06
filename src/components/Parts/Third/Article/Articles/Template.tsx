import Footer from "../../../../Footer/Footer"
import Tag from "../../../../tag/tag"
import Image from "../../../../Image/Image"
import "./Template.css"
import { useState } from "react"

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
OnClickNext: () => void
OnClickPrev: () => void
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


export default function ArticleTemplate({OnClickNext, OnClickPrev, MaxId, TagTitle, id, UlContent, Title, footerTitle, footerContent, TitleDiv, ContentDiv, TitleExample, ContentExample}: TemplateProps){
    const[hover,setHover] = useState(false)
    const[Buttonid, setId] = useState(0)
    return(
    <>
    <section className="SingleArticle">
    <div className="ArticleHeader">
        <Tag>{TagTitle}</Tag>
        <h1>{Title}</h1>
        <div className="ArticleButtons">
            <button onMouseEnter={() => setId(1)} onMouseLeave={() => setId(0)} className={Buttonid === 1 ? "hovering" : "not-hovering"} id={id > 1 ? "active" : "not-active"} onClick={OnClickPrev}>Prev</button>
            <button onMouseEnter={() => setId(2)} onMouseLeave={() => setId(0)} className={Buttonid === 2 ? "hovering" : "not-hovering"} id={id < MaxId ? "active" : "not-active"} onClick={OnClickNext}>Next</button>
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