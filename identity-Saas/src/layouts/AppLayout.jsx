import { useState } from "react"
import { NavLink, Outlet, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Landmark,
  StickyNote,
  Tags,
  ShieldAlert,
  Gavel,
  Award,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
} from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { cn, fullName, initials } from "../lib/utils"

const NAV = [
  {
    label: "Overview",
    items: [{ to: "/", label: "Dashboard", icon: LayoutDashboard, end: true }],
  },
  {
    label: "People",
    items: [
      { to: "/employees", label: "Employees", icon: Users },
      { to: "/work-info", label: "Work Information", icon: Briefcase },
      { to: "/bank-details", label: "Bank Details", icon: Landmark },
    ],
  },
  {
    label: "HR Records",
    items: [
      { to: "/notes", label: "Notes", icon: StickyNote },
      { to: "/tags", label: "Tags", icon: Tags },
      { to: "/action-types", label: "Action Types", icon: ShieldAlert },
      { to: "/disciplinary-actions", label: "Disciplinary Actions", icon: Gavel },
      { to: "/bonus-points", label: "Bonus Points", icon: Award },
      { to: "/policies", label: "Policies", icon: FileText },
    ],
  },
  {
    label: "Administration",
    items: [{ to: "/settings", label: "Settings", icon: Settings }],
  },
]

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex size-9 items-center justify-center rounded-[var(--radius)] bg-sidebar-active text-sidebar-active-foreground">
          <ShieldCheck className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-white">Horilla Identity</p>
          <p className="text-xs text-sidebar-muted">Admin Console</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main navigation">
        {NAV.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
              {group.label}
            </p>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sidebar-active text-sidebar-active-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-border hover:text-white",
                      )
                    }
                  >
                    <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                    {item.label}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
    </div>
  )
}

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-sidebar">
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 text-sidebar-muted hover:text-white"
            >
              <X className="size-5" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-md p-2 text-foreground hover:bg-muted lg:hidden"
          >
            <Menu className="size-5" />
          </button>

          <div className="hidden lg:block" />

          <div className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="flex items-center gap-2.5 rounded-[var(--radius)] px-2 py-1.5 hover:bg-muted"
            >
              <div className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {initials(user?.first_name, user?.last_name) === "?"
                  ? (user?.username || "?").charAt(0).toUpperCase()
                  : initials(user?.first_name, user?.last_name)}
              </div>
              <div className="hidden text-left leading-tight sm:block">
                <p className="text-sm font-medium text-foreground">
                  {fullName(user?.first_name, user?.last_name) === "—"
                    ? user?.username
                    : fullName(user?.first_name, user?.last_name)}
                </p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 z-20 mt-1 w-48 overflow-hidden rounded-[var(--radius)] border border-border bg-card py-1 shadow-lg">
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      navigate("/profile")
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    <Users className="size-4" /> My Profile
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      logout()
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-muted"
                  >
                    <LogOut className="size-4" /> Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
