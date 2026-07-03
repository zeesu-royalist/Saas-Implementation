import PageHeader from "../components/PageHeader"

export default function BankDetailsPage() {
  return (
    <div>
      <PageHeader title="Bank Details" description="Track payment and banking information for employees." />
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 text-sm text-muted-foreground">
        This section is ready for your bank detail records.
      </div>
    </div>
  )
}
