import Tag from "@/components/shared/text/Tag/tag";
import "@/components/shared/text/TaggerDiv/TaggerDiv.css";
import InfoBox from "@/components/shared/data/InfoBox/Infobox";
import { FormattedText } from "@/components/shared/text/TextContent/TextContent";

interface Sqc {
    tag?: string[];
    title?: string;
    desc?: string;
    id: number;
    real_id: number;
    InfoboxTitle?: string;
    InfoboxDetails?: string[];
}

export default function TaggerDiv({
    tag,
    title,
    desc,
    id,
    real_id,
    InfoboxDetails,
    InfoboxTitle,
}: Sqc) {
    return (
        <section className="TaggerId" id={real_id === id ? "active" : "not-active"}>
            <div className="TaggerIdTag">
                {tag?.map((value, index) => (
                    <Tag key={index} id={index === 0 ? "first" : "not-first"}>
                        {value}
                    </Tag>
                ))}
            </div>

            <section className="TaggerDivHeader">
                <div>
                    <h1>{title}</h1>
                    <p><FormattedText content={desc ?? ''} /></p>
                </div>

                {InfoboxTitle && InfoboxDetails && (
                    <div>
                        <InfoBox title={InfoboxTitle} details={InfoboxDetails} />
                    </div>
                )}
            </section>
        </section>
    );
}
