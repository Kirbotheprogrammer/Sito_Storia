import First_Half from '@/pages/Beccaria/components/First_Half/First_Half'
import Beccaria from '@/pages/Beccaria/components/Beccaria'
import NewPart from '@/pages/Beccaria/components/NewPart'
import '@/pages/Beccaria/components/Second.css'
import SectionHeader from '@/components/shared/layout/SectionHeader/SectionHeader'
import Image from '@/components/shared/media/Image/Image'
import cesbec2 from "../../assets/ilpensieroilluminato.avif"
function Second() {
  

  return (
    <>
    <section className='Articles'>
    <First_Half />
    <Image 
    img={cesbec2}
    alt="Immagine da aggiungere: Cesare Beccaria e l’Illuminismo italiano" />
    </section>
    <SectionHeader
      className="chapter-explorer-title"
      title="Esplora i capitoli"
      level={2}
    />
    <section className='Beccaria'>
    <Beccaria/>
    <NewPart />
    <hr />
    </section>
    </>
  )
}

export default Second
