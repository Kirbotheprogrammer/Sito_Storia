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
src?: string
alt: string
}

function LiGenerator({ UlContent }: TemplateProps) {
  return (
    <>
      {UlContent?.map((content, index) => (
        <li key={index}>
        <div className="SingleArticleLi">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4 text-[#e60000] shrink-0 mt-0.5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
        {content}
        </div>
        </li>
      ))}
    </>
  );
}


export default function ArticleTemplate({alt, src, OnClickNext, OnClickPrev, MaxId, TagTitle, id, UlContent, Title, footerTitle, footerContent, TitleDiv, ContentDiv, TitleExample, ContentExample}: TemplateProps){
    const[hover,setHover] = useState(false)
    const[Buttonid, setId] = useState(0)
    return(
    <>
    <section className="SingleArticle">
    <div className="ArticleHeader">
        <Tag>{TagTitle}</Tag>
        <h1>{Title}</h1>
        <div className="ArticleButtons">
            <button onMouseEnter={() => setId(1)} onMouseLeave={() => setId(0)} className={Buttonid === 1 ? "hovering" : "not-hovering"} id={id > 1 ? "active" : "not-active"} onClick={OnClickPrev}>Precedente</button>
            <button onMouseEnter={() => setId(2)} onMouseLeave={() => setId(0)} className={Buttonid === 2 ? "hovering" : "not-hovering"} id={id < MaxId ? "active" : "not-active"} onClick={OnClickNext}>Successivo</button>
        </div>
    </div>
        <Footer title={footerTitle} color="red">{footerContent}</Footer>
        <Image alt={alt} img={src}/>
        <div className="ArticleSection">
            <div style={{width: "70%"}}>
            <div className="DivTitle">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-scale w-4 h-4 text-blue-700" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path></svg>
            <h3>
                {TitleDiv}
                
            </h3>
            </div>
            <p>{ContentDiv}</p>
            </div>
            <ul className="different">
                <h3>Garanzie Chiave</h3>
                <LiGenerator id={id} UlContent={UlContent} ></LiGenerator>
            </ul>
        </div>
        <div className="Examples">
            <div className="ExampleTitle">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert w-4 h-4 text-blue-700" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
            <h3>{TitleExample}</h3>
            </div>
            <p>{ContentExample}</p>
        </div>
    </section>
    </>
    )
}