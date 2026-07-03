import PageHeader from "../components/PageHeader"

export default function ActionTypesPage() {
  return (
    <div>
      <PageHeader title="Action Types" description="Define the types of HR actions available in the system." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your action types configuration.
      </div>
    </div>
  )
}
