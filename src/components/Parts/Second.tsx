import First_Half from './Second/First_Half/First_Half'
import Beccaria from './Second/Beccaria'
function Second() {

  return (
    <>
    <section className='Beccaria'>
    <First_Half />
    </section>
    <h1 style={{textAlign: "center"}}>Esplora i capitoli</h1>
    <section className='Beccaria'>
    <Beccaria/>
    <hr style={{width: "100%"}}></hr>
    </section>
    </>
  )
}

export default Second
