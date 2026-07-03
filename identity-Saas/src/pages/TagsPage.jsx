import PageHeader from "../components/PageHeader"

export default function TagsPage() {
  return (
    <div>
      <PageHeader title="Tags" description="Organize employees and records with reusable tags." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your tagging system.
      </div>
    </div>
  )
}
