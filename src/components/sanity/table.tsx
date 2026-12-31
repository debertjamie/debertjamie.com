type TableRow = {
  _key?: string;
  cells?: string[];
};

type TableValue = {
  rows?: TableRow[];
};

// The @sanity/table plugin shape has no explicit header flag; by convention
// the first row holds the column labels, so it is rendered in <thead>.
export function TableComponent({ value }: { value: TableValue }) {
  const rows = value?.rows;
  if (!rows?.length) return null;

  const [headerRow, ...bodyRows] = rows;
  const headerCells = headerRow?.cells ?? [];

  return (
    <div className="thin-scrollbar my-7 w-full overflow-x-auto rounded-lg border border-line bg-paper">
      <table className="w-max min-w-full text-left text-base tabular-nums">
        <thead>
          <tr>
            {headerCells.map((cell, cellIndex) => (
              <th
                key={cellIndex}
                className="max-w-72 px-4 py-3 align-bottom font-semibold"
              >
                {cell ?? ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((row, rowIndex) => (
            <tr key={row._key ?? rowIndex}>
              {(row.cells ?? []).map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="max-w-72 border-t border-line px-4 py-2.5 align-top"
                >
                  {cell ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
