import PageHeader from "../components/PageHeader"

export default function DisciplinaryActionsPage() {
  return (
    <div>
      <PageHeader title="Disciplinary Actions" description="Log and review disciplinary actions for employees." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your disciplinary actions data.
      </div>
    </div>
  )
}
