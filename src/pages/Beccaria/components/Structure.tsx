import Tendina from '@/pages/Beccaria/components/Tendina/Tendina'
import '@/pages/Beccaria/components/Chapter.css'

interface StructureProps{
    Title: String,
    id: string,
    first_paragraph: String,
    second_paragraph: String
}

function Structure({Title, id, first_paragraph, second_paragraph}: StructureProps){
    return(
    <Tendina Title={Title} number={id}>
    <div className='Chapter-Wrapper'>
      <ul>
        <li>{first_paragraph}</li>
        <li id="Important">
            <hr></hr>
            <p>{second_paragraph}</p>
            </li>
      </ul>
    </div>
    </Tendina>
    )

}

export default Structure