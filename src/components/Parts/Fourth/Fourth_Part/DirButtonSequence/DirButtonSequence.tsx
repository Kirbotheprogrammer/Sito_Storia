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
}

function DirButtonSqc({ImgSrc, Active, RealNumber, Title, children, Title1, Title2, alt, content, content2}:DirButtonSequenceProps){
return(
    <>
    <div className="SqcTotalWrapper" id={(Active==RealNumber) ? "active" : "not-active"}>
    <section className="SqcWrapper">
    <div className="SqcTextWrapper">
    <h1>{Title}</h1>
    <p>{children}</p>
    <div className="SqcTextContainer">
        <SingleDiv Title={Title1}>{content}</SingleDiv>
        <SingleDiv Title={Title2}>{content2}</SingleDiv>
    </div>
    </div>
    <Image img={ImgSrc} alt={alt} className="ImageContainer" />
    </section>
    </div>
    </>
)
}

export default DirButtonSqc