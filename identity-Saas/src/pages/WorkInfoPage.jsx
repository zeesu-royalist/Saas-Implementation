import PageHeader from "../components/PageHeader"

export default function WorkInfoPage() {
  return (
    <div>
      <PageHeader title="Work Information" description="Manage work-related employee details here." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your work information records.
      </div>
    </div>
  )
}
