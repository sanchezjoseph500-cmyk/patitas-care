export default function DataTable({
  columns,
  rows,
  rowKey = (row) => row.id,
  caption,
  emptyMessage = 'No hay registros para mostrar.',
  minWidthClass = 'min-w-[44rem]',
}) {
  return (
    <div className="relative overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
      <table className={`w-full ${minWidthClass} border-collapse text-left`}>
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-line bg-canvas">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted sm:px-5 ${
                  column.align === 'right' ? 'text-right' : ''
                }`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-5 py-12 text-center text-sm leading-6 text-muted"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={rowKey(row, rowIndex)} className="transition-colors hover:bg-canvas/70">
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-4 text-sm text-ink sm:px-5 ${
                      column.align === 'right' ? 'text-right' : ''
                    } ${column.cellClassName ?? ''}`}
                  >
                    {column.render ? column.render(row, rowIndex) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
