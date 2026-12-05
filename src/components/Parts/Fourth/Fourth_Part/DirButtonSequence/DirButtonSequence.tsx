import Image from "../../../../Image/Image"
import SingleDiv from "./SingleDiv"
import "./DirButtonSqc.css"
interface DirButtonSequenceProps{
    ImgSrc?: string,
    Active?: number,
    RealNumber?: number,
    Title?: string,
    children?: React.ReactNode
    Title1?: string,
    Title2?: string,
    alt?: string,
    content?: string
    content2?: string
    tag?: Array<string>
}

function DirButtonSqc({ImgSrc, Active, RealNumber, Title, children, Title1, Title2, alt, content, content2, tag = []}:DirButtonSequenceProps){
  const renderTags = tag.length > 0 && (
    <div className="TagsContainer">
      {tag.map((item, index) => (
        <span key={index} className="Tag"><b>{item}</b></span>
      ))}
    </div>
  );
    return(
    <>
    <div className="SqcTotalWrapper" id={(Active==RealNumber) ? "active" : "not-active"}>
    <section className="SqcWrapper">

    {content && content2 ? (
    <div className="SqcTextWrapper" id="passive">
    <div className="ContentSqc">
    <h1>{Title}</h1>
    {renderTags}
    </div>
    <p>{children}</p>
    <div className="SqcTextContainer">
        <SingleDiv Title={Title1}>{content}</SingleDiv>
        <SingleDiv Title={Title2}>{content2}</SingleDiv>
    </div>
    </div>
    
    ) : 
    <div className="SqcTextWrapper" id="active">
    <div className="ContentSqc">
    <h1>{Title}</h1>
    {renderTags}
    </div>
    <p>{children}</p>
    </div>

    }
        
        
    
    
    
    {ImgSrc != null ? <Image img={ImgSrc} alt={alt} className="ImageContainer" /> : null}
    </section>
    </div>
    </>
)
}

export default DirButtonSqc