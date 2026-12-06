import "./tag.css"

interface TagProps{
    children: React.ReactNode
}

export default function tag({children}: TagProps){
    return(
        <><p className="tag">{children}</p></>
    )
}