import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Pagination({ page, pages, total, pageSize, onPageChange }) {
  if (!total) return null
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-muted-foreground">
        Showing <span className="font-medium text-foreground">{from}</span>–
        <span className="font-medium text-foreground">{to}</span> of{" "}
        <span className="font-medium text-foreground">{total}</span>
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="inline-flex h-9 items-center gap-1 rounded-[var(--radius)] border border-border bg-card px-3 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-40"
        >
          <ChevronLeft className="size-4" /> Prev
        </button>
        <span className="px-3 text-sm text-muted-foreground">
          Page {page} of {pages || 1}
        </span>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= (pages || 1)}
          className="inline-flex h-9 items-center gap-1 rounded-[var(--radius)] border border-border bg-card px-3 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-40"
        >
          Next <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
