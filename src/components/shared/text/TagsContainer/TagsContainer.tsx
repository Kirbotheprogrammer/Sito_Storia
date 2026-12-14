import { ReactNode } from "react";
import "@/components/shared/text/TagsContainer/Container.css"

interface TagContainerProps{
    Tags: Array<String>
    Icon?: ReactNode
}


function fillTag({Tags, Icon}:TagContainerProps){
    return(
        <>    {Tags.map((value => {
        return(
            <>
            <div className="SingleTag">
                {Icon}
                <p>{value}</p>
            </div>
            </>
        );
        }
    ))}
    </>
    );
}

export default function TagContainer({Tags, Icon}: TagContainerProps){
    return(
        <>
        <div className="Tags">
        {fillTag({Tags, Icon})}
        </div>
        </>
    )
}