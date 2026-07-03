import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Plus, Search, Users } from "lucide-react"
import { employees } from "../lib/api"
import { useAsync, useDebounced } from "../lib/hooks"
import { useToast } from "../context/ToastContext"
import PageHeader from "../components/PageHeader"
import DataTable from "../components/DataTable"
import Pagination from "../components/Pagination"
import EmployeeForm from "../components/EmployeeForm"
import { Button, Badge, Input, Select } from "../components/ui"
import { fullName, initials } from "../lib/utils"

const PAGE_SIZE = 20

export default function EmployeesPage() {
  const navigate = useNavigate()
  const toast = useToast()
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState("")
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounced(search)
  const [showForm, setShowForm] = useState(false)

  const params = useMemo(() => {
    const p = { page, page_size: PAGE_SIZE }
    if (statusFilter !== "") p.is_active = statusFilter === "active"
    return p
  }, [page, statusFilter])

  const { data, loading, error, refetch } = useAsync(() => employees.list(params), [params])

  const items = data?.items || []
  const filtered = useMemo(() => {
    if (!debouncedSearch.trim()) return items
    const q = debouncedSearch.toLowerCase()
    return items.filter(
      (e) =>
        fullName(e.employee_first_name, e.employee_last_name).toLowerCase().includes(q) ||
        (e.email || "").toLowerCase().includes(q) ||
        (e.badge_id || "").toLowerCase().includes(q) ||
        (e.phone || "").toLowerCase().includes(q),
    )
  }, [items, debouncedSearch])

  async function handleCreate(payload) {
    await employees.create(payload)
    toast.success("Employee created")
    refetch()
  }

  const columns = [
    {
      key: "name",
      header: "Employee",
      render: (e) => (
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            {initials(e.employee_first_name, e.employee_last_name)}
          </div>
          <div>
            <p className="font-medium text-foreground">{fullName(e.employee_first_name, e.employee_last_name)}</p>
            <p className="text-xs text-muted-foreground">{e.email}</p>
          </div>
        </div>
      ),
    },
    { key: "badge_id", header: "Badge ID", render: (e) => e.badge_id || "—" },
    { key: "phone", header: "Phone", render: (e) => e.phone || "—" },
    {
      key: "location",
      header: "Location",
      render: (e) => [e.city, e.country].filter(Boolean).join(", ") || "—",
    },
    {
      key: "is_active",
      header: "Status",
      render: (e) => (
        <Badge tone={e.is_active ? "success" : "muted"}>{e.is_active ? "Active" : "Inactive"}</Badge>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Employees"
        description="Manage employee profiles and identity records."
        actions={
          <Button onClick={() => setShowForm(true)}>
            <Plus className="size-4" /> Add Employee
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search on this page by name, email, badge, phone…"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-full sm:w-44">
          <Select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setPage(1)
            }}
          >
            <option value="">All statuses</option>
            <option value="active">Active only</option>
            <option value="inactive">Inactive only</option>
          </Select>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={filtered}
        loading={loading}
        error={error}
        onRetry={refetch}
        onRowClick={(e) => navigate(`/employees/${e.id}`)}
        emptyTitle="No employees found"
        emptyDescription="Add your first employee to get started."
      />

      {!loading && !error && !debouncedSearch && data && (
        <Pagination
          page={data.page}
          pages={data.pages}
          total={data.total}
          pageSize={data.page_size}
          onPageChange={setPage}
        />
      )}

      <EmployeeForm open={showForm} onClose={() => setShowForm(false)} onSubmit={handleCreate} mode="create" />
    </div>
  )
}
