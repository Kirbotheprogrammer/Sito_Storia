import '@/pages/Constitution/components/Article/Structure.css'

interface StructureProps{
    children: React.ReactNode
}


function Structure_Articles({children}: StructureProps){
    return(
        <>
        <section className="Structure-Wrapper">
            {children}
        </section>
        </>
    )
}

export default Structure_Articles