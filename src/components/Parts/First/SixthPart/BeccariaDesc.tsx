import "./BeccariaDesc.css"

interface BeccariaDescProps{
    children: React.ReactNode
}

function BeccariaDesc({children}: BeccariaDescProps){
return(
    <>
    <div className="BeccariaHeader">
        <p id="Title">Title</p>
        <p id="date">date</p>
    </div>
    <hr></hr>
    <section>
        <div>
            <p>TITLE</p>
        </div>
        <div className="BeccariaDescription">
            <p>{children}</p>
        </div>
        <div className="BeccariaFooter">
            <p>footer</p>
        </div>
    </section>
    </>
)
}

export default BeccariaDesc