export default function TableLayout({
  title,
  actions,
  columns,
  rows,
  emptyText
}) {
  const hasRows = rows && rows.length > 0;

  return (
    <div className="space-y-4">
      {title || actions ? (
        <div className="flex flex-wrap items-start justify-between gap-4">
          {title ? (
            <h2 className="text-lg font-semibold text-white">{title}</h2>
          ) : null}
          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <div className="grid grid-cols-1 gap-0">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] border-b border-white/10 bg-white/10 text-xs uppercase tracking-wide text-white/70">
            {columns.map((column) => (
              <div key={column.key} className="px-4 py-3">
                {column.header}
              </div>
            ))}
          </div>
          {hasRows ? (
            <div className="divide-y divide-white/5">
              {rows.map((row, index) => (
                <div
                  key={row.id ?? index}
                  className="grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] text-sm text-white"
                >
                  {columns.map((column) => (
                    <div key={column.key} className="px-4 py-3">
                      {row[column.key] ?? "-"}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="px-4 py-6 text-sm text-white/70">
              {emptyText ?? "No data"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
