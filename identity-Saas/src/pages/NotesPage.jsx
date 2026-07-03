import PageHeader from "../components/PageHeader"

export default function NotesPage() {
  return (
    <div>
      <PageHeader title="Notes" description="Keep HR notes and administrative observations in one place." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your HR notes.
      </div>
    </div>
  )
}
