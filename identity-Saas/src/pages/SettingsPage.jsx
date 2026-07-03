import PageHeader from "../components/PageHeader"

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Configure system preferences and integrations." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your system settings.
      </div>
    </div>
  )
}
