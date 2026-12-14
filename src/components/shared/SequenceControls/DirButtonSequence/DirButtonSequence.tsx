import type { ReactNode } from 'react'
import Image from "@/components/shared/media/Image/Image";
import SingleDiv from "@/components/shared/SequenceControls/DirButtonSequence/SingleDiv";
import List, {type ListProps} from "@/components/shared/data/List/List";
import "@/components/shared/SequenceControls/DirButtonSequence/DirButtonSqc.css";
import { TextContent } from "@/components/shared/text/TextContent/TextContent";

interface DirButtonSequenceProps {
    ImgSrc?: string;
    Active?: number;
    RealNumber?: number;
    Title?: string;
    children?: ReactNode;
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

    const hasImage = Boolean(ImgSrc || alt);
    const isActive = Active == null || RealNumber == null || Active === RealNumber;

    return (
        <div className="SqcTotalWrapper" data-state={isActive ? 'active' : 'not-active'}>
            <section className="SqcWrapper" data-has-image={hasImage}>
                
                <div className="SqcTextWrapper">
                    <header className="ContentSqc">
                        <h2>{Title}</h2>
                        {renderTags}
                    </header>
                    
                    {children && (
                        typeof children === 'string' ? (
                            <TextContent content={children} />
                        ) : (
                            <div className="SqcDescription">{children}</div>
                        )
                    )}

                    {(content || content2) && (
                        <div className="SqcTextContainer">
                            {content && <SingleDiv Title={Title1}>{content}</SingleDiv>}
                            {content2 && <SingleDiv Title={Title2}>{content2}</SingleDiv>}
                        </div>
                    )}

                    {/* Renderizza il componente List solo se listProps viene passato */}
                    {listProps && <List {...listProps} />}
                </div>

                {hasImage && <Image img={ImgSrc} alt={alt} className="ImageContainer" />}
            </section>
        </div>
    );
}

export default DirButtonSqc;
