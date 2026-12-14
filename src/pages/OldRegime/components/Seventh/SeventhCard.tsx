import "@/pages/OldRegime/components/Seventh/SeventhCard.css"

interface SeventhCardProps{
    children: React.ReactNode
    title: string
    type: string
    year: number
    CustomColor?: string
}

function SeventhCard({children, title, type, year, CustomColor}:SeventhCardProps){
    return(
        <>
        <section className="SeventhCard" style={{ backgroundColor: CustomColor != null ? CustomColor : 'rgb(30, 50, 70)' }}>
            <div className="SeventhCardTitle">
                <h1 className="TitleCard">{year}</h1>
                <p className="TypeCard">{type}</p>
            </div>
            <div>
                <h1 className="UserCard">{title}</h1>
                <p>{children}</p>
            </div>
        </section>
        </>
    )
}

export default SeventhCard