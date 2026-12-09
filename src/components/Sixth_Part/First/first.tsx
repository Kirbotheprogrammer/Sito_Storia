import Image from "../../Image/Image"
import "./first.css"
import TagContainer from "../../TagsContainer/TagsContainer"
import { ReactNode } from "react";

interface FirstProps {
    Tags: string[];
}

const Data: FirstProps = {
    Tags: ["test", "test2"],
}

export default function First() {
    return (
        <div className="ArticlesAmnesty">
            <div className="AmenstyArticle">
                <h3>Nascita e origini</h3>
                <p>test</p>
                <Image alt="test" />
            </div>

            <div className="AmenstyArticle">
                <h3>Modo d’azione e punto di riferimento</h3>
                <p>test</p>
                <TagContainer Tags={Data.Tags} />
                <Image alt="test" />
            </div>
        </div>
    )
}
