import { Link } from "react-router-dom"
import {
  Users,
  UserCheck,
  Gavel,
  Award,
  FileText,
  Tags,
  ArrowRight,
  Activity,
} from "lucide-react"
import {
  employees,
  disciplinaryActions,
  bonusPoints,
  policies,
  tags,
  system,
} from "../lib/api"
import { useAsync } from "../lib/hooks"
import { useAuth } from "../context/AuthContext"
import PageHeader from "../components/PageHeader"
import { Card, Spinner, Badge } from "../components/ui"
import { fullName } from "../lib/utils"

function StatCard({ icon: Icon, label, value, loading, to, tone = "primary" }) {
  const tones = {
    primary: "bg-accent text-accent-foreground",
    success: "bg-[color-mix(in_srgb,var(--color-success)_15%,white)] text-[var(--color-success)]",
    warning: "bg-[color-mix(in_srgb,var(--color-warning)_18%,white)] text-[var(--color-warning)]",
  }
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className={`flex size-10 items-center justify-center rounded-[var(--radius)] ${tones[tone]}`}>
          <Icon className="size-5" />
        </div>
        {to && (
          <Link to={to} className="text-muted-foreground hover:text-primary" aria-label={`View ${label}`}>
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      <p className="mt-4 text-3xl font-semibold text-foreground">
        {loading ? <Spinner /> : value}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </Card>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const empAll = useAsync(() => employees.list({ page: 1, page_size: 1 }), [])
  const empActive = useAsync(() => employees.list({ page: 1, page_size: 1, is_active: true }), [])
  const recent = useAsync(() => employees.list({ page: 1, page_size: 5 }), [])
  const da = useAsync(() => disciplinaryActions.list({ page: 1, page_size: 1 }), [])
  const bp = useAsync(() => bonusPoints.list({ page: 1, page_size: 1 }), [])
  const pol = useAsync(() => policies.list({ page: 1, page_size: 1 }), [])
  const tg = useAsync(() => tags.list({ page: 1, page_size: 1 }), [])
  const health = useAsync(() => system.health(), [])

  const total = (r) => (r.data ? r.data.total : "—")

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${
          fullName(user?.first_name, user?.last_name) === "—" ? user?.username : user?.first_name || user?.username
        }`}
        description="Overview of your organization's identity records."
        actions={
          <Badge tone={health.error ? "danger" : health.loading ? "muted" : "success"}>
            <Activity className="size-3" />
            {health.error ? "API unreachable" : health.loading ? "Checking…" : "API healthy"}
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total Employees" value={total(empAll)} loading={empAll.loading} to="/employees" />
        <StatCard
          icon={UserCheck}
          label="Active Employees"
          value={total(empActive)}
          loading={empActive.loading}
          tone="success"
          to="/employees"
        />
        <StatCard
          icon={Gavel}
          label="Disciplinary Actions"
          value={total(da)}
          loading={da.loading}
          tone="warning"
          to="/disciplinary-actions"
        />
        <StatCard icon={Award} label="Bonus Points" value={total(bp)} loading={bp.loading} to="/bonus-points" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Recently added employees</h2>
            <Link to="/employees" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          {recent.loading ? (
            <div className="flex justify-center py-8">
              <Spinner />
            </div>
          ) : recent.error ? (
            <p className="py-6 text-center text-sm text-danger">{recent.error.message}</p>
          ) : recent.data?.items?.length ? (
            <ul className="divide-y divide-border">
              {recent.data.items.map((e) => (
                <li key={e.id}>
                  <Link
                    to={`/employees/${e.id}`}
                    className="flex items-center justify-between gap-3 py-3 hover:opacity-80"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">
                        {fullName(e.employee_first_name, e.employee_last_name)}
                      </p>
                      <p className="truncate text-sm text-muted-foreground">{e.email}</p>
                    </div>
                    <Badge tone={e.is_active ? "success" : "muted"}>{e.is_active ? "Active" : "Inactive"}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-sm text-muted-foreground">No employees yet.</p>
          )}
        </Card>

        <div className="flex flex-col gap-4">
          <StatCard icon={FileText} label="Policies" value={total(pol)} loading={pol.loading} to="/policies" />
          <StatCard icon={Tags} label="Tags" value={total(tg)} loading={tg.loading} to="/tags" />
        </div>
      </div>
    </div>
  )
}
