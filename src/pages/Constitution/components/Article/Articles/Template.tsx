import Footer from "@/components/shared/layout/Footer/Footer"
import Tag from "@/components/shared/text/Tag/tag"
import Icon from "@/components/shared/media/Icon/Icon"
import Image from "@/components/shared/media/Image/Image"
import { FormattedText } from "@/components/shared/text/TextContent/TextContent"
import "@/pages/Constitution/components/Article/Articles/Template.css"

interface TemplateProps{
id: number
Title?: string,
footerContent?: string,
footerTitle?: string,
TitleDiv?: string
ContentDiv?: string
UlContent?: readonly string[]
TitleExample?: string
ContentExample?: string
TagTitle?: string
MaxId: number
OnClickNext: () => void
OnClickPrev: () => void
src?: string
alt: string
}

function LiGenerator({ UlContent }: Pick<TemplateProps, 'UlContent'>) {
  return (
    <>
      {UlContent?.map((content, index) => (
        <li key={index}>
        <div className="SingleArticleLi">
        <Icon name="check" color="var(--color-accent)" size={18} />
        {content}
        </div>
        </li>
      ))}
    </>
  );
}


export default function ArticleTemplate({alt, src, OnClickNext, OnClickPrev, MaxId, TagTitle, id, UlContent, Title, footerTitle, footerContent, TitleDiv, ContentDiv, TitleExample, ContentExample}: TemplateProps){
    return(
    <>
    <section className="SingleArticle">
    <header className="ArticleHeader">
        <Tag>{TagTitle}</Tag>
        <h2>{Title}</h2>
        <nav className="ArticleButtons" aria-label="Navigazione dei commi">
            <button type="button" disabled={id <= 1} onClick={OnClickPrev}>Precedente</button>
            <button type="button" disabled={id >= MaxId} onClick={OnClickNext}>Successivo</button>
        </nav>
    </header>
        <Footer title={footerTitle} color="var(--color-accent)">{footerContent}</Footer>
        <Image alt={alt} img={src}/>
        <div className="ArticleSection">
            <div className="ArticleContent">
            <header className="DivTitle">
            <Icon name="scale" color="var(--color-accent)" size={20} />
            <h3>{TitleDiv}</h3>
            </header>
            <p><FormattedText content={ContentDiv ?? ''} /></p>
            </div>
            <section className="different" aria-labelledby={`guarantees-${id}`}>
                <header>
                    <h3 id={`guarantees-${id}`}>Garanzie chiave</h3>
                </header>
                <ul>
                    <LiGenerator UlContent={UlContent} />
                </ul>
            </section>
        </div>
        <div className="Examples">
            <header className="ExampleTitle">
            <Icon name="shield-alert" color="var(--color-accent)" size={20} />
            <h3>{TitleExample}</h3>
            </header>
            <p><FormattedText content={ContentExample ?? ''} /></p>
        </div>
    </section>
    </>
    )
}