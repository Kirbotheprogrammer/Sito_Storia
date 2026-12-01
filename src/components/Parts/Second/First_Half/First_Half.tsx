import Paper from '../Paper_Sheet/Paper_sheet'
import './First_Half.css'
import Separator from '../../../../assets/separator.png'

function First_Half() {

  return (
    <>
    
    <div className='Papers'>
    
    <Paper Title="Capitolo XXVIII"><p>
      Questa inutile prodigalità di supplicii, che non ha mai resi migliori gli uomini, 
      mi ha spinto ad esaminare se la morte sia veramente utile e giusta in un governo bene organizzato. 
      Qual può essere il diritto che si attribuiscono gli uomini di trucidare i loro simili? 
      Non certamente quello da cui risultano la sovranità e le leggi...
      
    </p></Paper>
    
    <div className='Description'>
    <h3 style={{textAlign:'center'}}>Cesare Beccaria 1764</h3>
    <h1 style={{textAlign:'center'}}>"Dei Delitti e delle Pene"</h1>
    <img src={Separator} style={{height: "90px", justifySelf:"center",}}></img>
    <p style={{textAlign:'center'}}>Questa desc. è da modificare!!</p>

    {/* <button id='BeccariaButton'>Esplora l'opera
      <svg className="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
    </button> */}


    </div>
    <Paper Title="Capitolo XVI"><p>Una crudeltà consacrata dall'uso nella maggior parte delle nazioni è la tortura del reo 
      mentre si forma il processo, o per constringerlo a confessare un delitto, o per le contradizioni 
      nelle quali incorre, o per la scoperta dei complici, o per non so quale metafisica ed incomprensibile purgazione d'infamia, 
      o finalmente per altri delitti di cui potrebbe esser reo, ma dei quali non è accusato...</p></Paper>
    </div>
    </>
    
  )
}

export default First_Half
