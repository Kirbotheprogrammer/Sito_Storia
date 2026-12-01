import Chapter_1 from "./Chapter/1/Chapter_1"
import Chapter_2 from "./Chapter/2/Chapter_2"
import Chapter_3 from "./Chapter/3/Chapter_3"
import './Beccaria.css'

function Beccaria(){
    return(
        <>
        <section className="Chapters">
        <Chapter_1 />
        <Chapter_2 />
        <Chapter_3 />
        </section>
        </>
    )

}

export default Beccaria