import PageHeader from "../components/PageHeader"

export default function PoliciesPage() {
  return (
    <div>
      <PageHeader title="Policies" description="Manage HR and company policy documentation." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your policy documents.
      </div>
    </div>
  )
}
