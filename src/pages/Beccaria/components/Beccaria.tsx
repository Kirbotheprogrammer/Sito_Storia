import Chapter_1 from "@/pages/Beccaria/components/Chapter/1/Chapter_1"
import Chapter_2 from "@/pages/Beccaria/components/Chapter/2/Chapter_2"
import Chapter_3 from "@/pages/Beccaria/components/Chapter/3/Chapter_3"
import '@/pages/Beccaria/components/Beccaria.css'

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