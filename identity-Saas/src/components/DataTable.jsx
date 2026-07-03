import { Spinner, EmptyState, ErrorState } from "./ui"
import { Inbox } from "lucide-react"

export default function DataTable({ columns, rows, loading, error, onRetry, emptyTitle = "No records", emptyDescription, onRowClick, keyField = "id" }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-[var(--radius)] border border-border bg-card py-16">
        <Spinner className="size-7" />
      </div>
    )
  }
  if (error) {
    return <ErrorState message={error.message} onRetry={onRetry} />
  }
  if (!rows || rows.length === 0) {
    return <EmptyState icon={Inbox} title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row[keyField]}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`border-b border-border last:border-0 transition hover:bg-muted/40 ${
                  onRowClick ? "cursor-pointer" : ""
                }`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 align-middle text-foreground">
                    {col.render ? col.render(row) : row[col.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
