import "../First.css"

interface WrapperProps{
    children: React.ReactNode
}

function Wrapper({children}: WrapperProps){
    return(
        <>
    <section className="ThirdPartWrapper">
        {children}
    </section>
        </>
    )
}    

export default Wrapper
