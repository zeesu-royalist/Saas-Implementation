import PageHeader from "../components/PageHeader"

export default function ProfilePage() {
  return (
    <div>
      <PageHeader title="Profile" description="View and manage your personal account details." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your profile information.
      </div>
    </div>
  )
}
