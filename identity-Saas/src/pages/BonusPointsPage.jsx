import PageHeader from "../components/PageHeader"

export default function BonusPointsPage() {
  return (
    <div>
      <PageHeader title="Bonus Points" description="Review bonus point allocations and history." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your bonus points records.
      </div>
    </div>
  )
}
