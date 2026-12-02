import Separator from '../../../../assets/separator.png'
import './First_Half.css'

interface DivFirstHalfProps {
    children?: React.ReactNode;
    Title?: string;
    Description?: string;
    }

function DivFirstHalf({ children, Title, Description }: DivFirstHalfProps) {
  return (
    <>
    <div className='Description'>
    <h3 style={{textAlign:'center'}}>{Title}</h3>
    <h1 style={{textAlign:'center'}}>{Description}</h1>
    <img src={Separator} style={{height: "90px", justifySelf:"center",}}></img>
    <p style={{textAlign:'center'}}>{children}</p>
    </div>
    </>
    )
}

export default DivFirstHalf