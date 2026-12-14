import Structure_Articles from '@/pages/Constitution/components/Article/Structure'
import MainPage from '@/pages/Constitution/components/MainPage/MainPage'
import Article_13 from '@/pages/Constitution/components/Article/Articles/Article_13th'
import Article_27 from '@/pages/Constitution/components/Article/Articles/Article_27th'

function Third(){
    return(
        <>
        <section className="Articles">
        <MainPage />
        <Structure_Articles children={<Article_13 />} />
        <Structure_Articles children={<Article_27 />} />
        <hr />
        </section>
        </>
    )
}

export default Third