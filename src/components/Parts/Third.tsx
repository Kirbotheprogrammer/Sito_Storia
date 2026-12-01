import '../../App.css'
import Structure_Articles from './Third/Article/Structure'
import MainPage from './Third/MainPage/MainPage'
import Article_13 from './Third/Article/Articles/Article_13th'
import Article_27 from './Third/Article/Articles/Article_27th'

function Third(){
    return(
        <>
        <section className="Articles">
        <MainPage />
        <Structure_Articles children={<Article_13 />} />
        <Structure_Articles children={<Article_27 />} />
        <hr style={{width: "100%"}}></hr>
        </section>
        </>
    )
}

export default Third