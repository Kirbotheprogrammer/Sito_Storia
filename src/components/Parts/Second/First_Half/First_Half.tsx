import Paper from '../Paper_Sheet/Paper_sheet'
import './First_Half.css'
import first_paragraph from "../Paper_text/1.txt?raw"
import second_paragraph from "../Paper_text/2.txt?raw"
import DivFirstHalf from './DivFirstHalf'
import first from "./1.txt?raw"
function First_Half() {

  return (
    <>
    
    <div className='Papers'>
    
    <Paper Title="Capitolo XXVIII" children={first_paragraph} />
    <DivFirstHalf Title="Cesare Beccaria 1764" Description="Dei Delitti e delle Pene">{first}</DivFirstHalf>
    <Paper Title="Capitolo XVI" children={second_paragraph} />
    </div>
    </>
    
  )
}

export default First_Half
