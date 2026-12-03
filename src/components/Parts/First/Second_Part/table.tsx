import ThMyTable from "./Table/ThMyTable";
import "./Table/table.css";

function TablePyramid() {
  return (
    <div className="Table">
      <ThMyTable
        Name="Aspetto"
        firstRow="Giurisdizione"
        secondRow="Tortura giudiziaria"
        thirdRow="Pena capitale"
        fourthRow="Pene detentive"
      />
      <ThMyTable
        Name="Nobiltà e Clero"
        firstRow="Diritto di essere giudicati da tribunali di pari o ecclesiastici"
        secondRow="Generalmente esenti (salvo reati gravissimi come la lesa maestà)"
        thirdRow="Decapitazione (ritenuta morte rapida e «onorevole»)"
        fourthRow="Arresto in fortezze o esilio nelle proprie terre"
      />
      <ThMyTable
        Name="Terzo Stato"
        firstRow="Tribunali ordinari, regi o signorili"
        secondRow="Applicata regolarmente come strumento di indagine"
        thirdRow="Impiccagione, ruota, squartamento o rogo (pene infamanti)"
        fourthRow="Lavori forzati, galera (ai remi delle navi) o fustigazione"
      />
    </div>
  );
}

export default TablePyramid;