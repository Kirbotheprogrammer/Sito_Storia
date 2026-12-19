import Tendina from '@/pages/Beccaria/components/Tendina/Tendina'
import '@/pages/Beccaria/components/Chapter.css'
import { TextContent } from '@/components/shared/text/TextContent/TextContent'

interface StructureProps{
    Title: string,
    id: string,
    first_paragraph: string,
    second_paragraph: string
}

function Structure({Title, id, first_paragraph, second_paragraph}: StructureProps){
    return(
    <Tendina Title={Title} number={id}>
    <div className='Chapter-Wrapper'>
      <ul>
        <li><TextContent content={first_paragraph} /></li>
        <li id="Important">
            <hr></hr>
            <TextContent content={second_paragraph} />
            </li>
      </ul>
    </div>
    </Tendina>
    )

}

export default Structure