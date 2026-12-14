import Paper from '@/pages/Beccaria/components/Paper_Sheet/Paper_sheet'
import '@/pages/Beccaria/components/First_Half/First_Half.css'
import first_paragraph from "@/pages/Beccaria/content/Paper_text/1.txt?raw"
import second_paragraph from "@/pages/Beccaria/content/Paper_text/2.txt?raw"
import DivFirstHalf from '@/pages/Beccaria/components/First_Half/DivFirstHalf'
import first from "@/pages/Beccaria/content/First_Half/1.txt?raw"
function First_Half() {

  return (
    <>
    
    <div className="Papers">
      <div className="Papers-feature">
        <Paper Title="Capitolo XXVIII">{first_paragraph}</Paper>
        <DivFirstHalf Title="Cesare Beccaria 1764" Description="Dei Delitti e delle Pene">
          {first}
        </DivFirstHalf>
        <Paper Title="Capitolo XVI">{second_paragraph}</Paper>
      </div>
    </div>
    </>
    
  )
}

export default First_Half
