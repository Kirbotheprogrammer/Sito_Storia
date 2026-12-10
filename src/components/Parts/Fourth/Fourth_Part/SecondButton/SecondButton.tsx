import { useState } from "react";
import "./SecondButton.css"
interface SecondButtonProps{
    id: string,
    real_id:number;
    Title?: String,
    Description?: React.ReactNode,
    onClick: () => void;
    id_active: number;
}

function SecondButton({id, Title, Description, onClick, id_active, real_id}: SecondButtonProps){
return(
<>
    <button onClick={onClick} className="SecondButton-wrapper" id={(id_active == real_id) ? "active" : "not-active"}>
    <div onClick={onClick} id={(id_active == real_id) ? "active" : "not-active"} className="SecondButton-id" ><p>{id}</p></div>
    <div onClick={onClick} id={(id_active == real_id) ? "active" : "not-active"}className="SecondButton-Content">
    <p>{Title}</p>
    <p>{Description}</p>
    </div>
    </button>
</>
)
}

export default SecondButton