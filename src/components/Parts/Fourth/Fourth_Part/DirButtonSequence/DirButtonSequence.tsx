import Image from "../../../../Image/Image";
import SingleDiv from "./SingleDiv";
import List, {type ListProps} from "../../../../List/List";
import "./DirButtonSqc.css";

interface DirButtonSequenceProps {
    ImgSrc?: string;
    Active?: number;
    RealNumber?: number;
    Title?: string;
    children?: React.ReactNode;
    Title1?: string;
    Title2?: string;
    alt?: string;
    content?: string;
    content2?: string;
    tag?: Array<string>;
    listProps?: ListProps; 
}

function DirButtonSqc({
    ImgSrc,
    Active,
    RealNumber,
    Title,
    children,
    Title1,
    Title2,
    alt,
    content,
    content2,
    tag = [],
    listProps
}: DirButtonSequenceProps) {
    
    const renderTags = tag.length > 0 && (
        <div className="TagsContainer">
            {tag.map((item, index) => (
                <span key={index} className="Tag"><b>{item}</b></span>
            ))}
        </div>
    );

    const hasContent = Boolean(content || content2 || listProps);

    return (
        <div className="SqcTotalWrapper" id={Active === RealNumber ? "active" : "not-active"}>
            <section className="SqcWrapper">
                
                <div className="SqcTextWrapper" id={hasContent ? "passive" : "active"}>
                    <div className="ContentSqc">
                        <h1>{Title}</h1>
                        {renderTags}
                    </div>
                    
                    {children && <p>{children}</p>}

                    {(content || content2) && (
                        <div className="SqcTextContainer">
                            {content && <SingleDiv Title={Title1}>{content}</SingleDiv>}
                            {content2 && <SingleDiv Title={Title2}>{content2}</SingleDiv>}
                        </div>
                    )}

                    {/* Renderizza il componente List solo se listProps viene passato */}
                    {listProps && <List {...listProps} />}
                </div>

                {ImgSrc != null && <Image img={ImgSrc} alt={alt} className="ImageContainer" />}
            </section>
        </div>
    );
}

export default DirButtonSqc;
