import "./tag.css"

interface TagProps{
    children: React.ReactNode
    id?: string
}

export default function tag({children, id}: TagProps){
    return(
        <><p className="tag" id={id}>{children}</p></>
    )
}