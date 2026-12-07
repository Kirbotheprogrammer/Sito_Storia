import First_Half from './Second/First_Half/First_Half'
import Beccaria from './Second/Beccaria'
import Card_Object from './Fourth/Second_Part/Card_Object/Card-Object'
import NewPart from './Second/NewPart'
function Second() {

  return (
    <>
    <section className='Articles'>
    <First_Half />
    </section>
    <h1 style={{textAlign: "center"}}>Esplora i capitoli</h1>
    <section className='Beccaria'>
    <Beccaria/>
    <NewPart />
    <hr style={{width: "100%"}}></hr>
    </section>
    </>
  )
}

export default Second
