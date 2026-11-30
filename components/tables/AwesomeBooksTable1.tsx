import type { CaseStudyTableData } from "@/lib/caseStudies";

type CaseStudyTableProps = {
  table?: CaseStudyTableData;
  hiddenMobileColumn?: number;
  hideFirstColumn?: boolean;
};

const fallbackTable: CaseStudyTableData = {
  columns: [
    "PLATFORM",
    "BASELINE",
    "INDUSTRY AVERAGE",
    "PROJECT TARGET",
    "FINAL OUTCOME",
    "UPLIFT",
  ],
  rows: [],
};

function getCellValue(
  cell: CaseStudyTableData["rows"][number]["cells"][number],
) {
  return typeof cell === "object" ? cell.value : cell;
}

function getCellClassName(
  cell: CaseStudyTableData["rows"][number]["cells"][number],
) {
  const tone = typeof cell === "object" ? cell.tone : undefined;

  if (tone === "red") {
    return "text-red-500";
  }

  if (tone === "green") {
    return "text-green-400";
  }

  if (tone === "yellow") {
    return "text-yellow-400";
  }

  if (tone === "blue") {
    return "text-blue-400";
  }

  return "";
}

function getMobileColumnClass(
  columnIndex: number,
  hiddenMobileColumn?: number,
) {
  return hiddenMobileColumn === columnIndex + 1 ? "hidden sm:table-cell" : "";
}

const AwesomeBooksTable1 = ({
  table = fallbackTable,
  hiddenMobileColumn,
  hideFirstColumn,
}: CaseStudyTableProps) => {
  const columns = hideFirstColumn ? table.columns.slice(1) : table.columns;

  return (
    <table className="w-full border-collapse border border-gray-300 text-xs md:text-sm">
      <thead>
        <tr>
          {columns.map((column, columnIndex) => (
            <th
              key={column}
              className={`bg-[rgba(250,250,250,0.2)] border border-gray-300 p-2 text-left text-sm sm:text-[1rem] ${getMobileColumnClass(columnIndex, hiddenMobileColumn)}`}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, rowIndex) => {
          const cells = hideFirstColumn ? row.cells.slice(1) : row.cells;
          return (
          <tr
            key={`${row.cells.join("-")}-${rowIndex}`}
            className="hover:bg-gray-50/30"
          >
            {cells.map((cell, cellIndex) => (
              <td
                key={`${getCellValue(cell)}-${cellIndex}`}
                className={`border border-gray-300 p-2 text-sm sm:text-[1rem] ${getMobileColumnClass(cellIndex, hiddenMobileColumn)} ${getCellClassName(cell)}`}
              >
                {getCellValue(cell)}
              </td>
            ))}
          </tr>
          );
        })}
        {table.footer ? (
          <tr className="font-semibold">
            <td
              className="border border-gray-300 p-2 text-center"
              colSpan={
                table.footer.labelColSpan ??
                Math.floor(table.columns.length / 2)
              }
            >
              {table.footer.label}
            </td>
            <td
              className="border border-gray-300 p-2 text-center"
              colSpan={
                table.footer.valueColSpan ??
                table.columns.length - Math.floor(table.columns.length / 2)
              }
            >
              {table.footer.value}
            </td>
          </tr>
        ) : null}
      </tbody>
    </table>
  );
};

export default AwesomeBooksTable1;
