import "@/pages/OldRegime/components/Second_Part/Table/table.css";

interface ThMyTableProps {
  Name?: string;
  firstRow?: string;
  secondRow?: string;
  thirdRow?: string;
  fourthRow?: string;
}

function ThMyTable({ Name, firstRow, secondRow, thirdRow, fourthRow }: ThMyTableProps) {
  return (
    <div className="columnGroup">
      <div className="cell headerCell">{Name}</div>
      <div className="cell">{firstRow}</div>
      <div className="cell">{secondRow}</div>
      <div className="cell">{thirdRow}</div>
      <div className="cell">{fourthRow}</div>
    </div>
  );
}

export default ThMyTable;