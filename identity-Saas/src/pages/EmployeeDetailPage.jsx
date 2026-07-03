import { useState } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import {
  ArrowLeft,
  Pencil,
  Trash2,
  KeyRound,
  Power,
  Mail,
  MapPin,
  Gavel,
  Award,
} from "lucide-react"
import { employees } from "../lib/api"
import { useAsync } from "../lib/hooks"
import { useToast } from "../context/ToastContext"
import { Button, Badge, Card, Spinner, ErrorState, Modal, Input } from "../components/ui"
import EmployeeForm from "../components/EmployeeForm"
import ConfirmDialog from "../components/ConfirmDialog"
import { fullName, initials, formatDate, formatDateTime } from "../lib/utils"

const TABS = ["Profile", "Disciplinary", "Bonus Points"]

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [tab, setTab] = useState("Profile")
  const [showEdit, setShowEdit] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const { data: emp, loading, error, refetch } = useAsync(() => employees.get(id), [id])

  async function handleUpdate(payload) {
    await employees.update(id, payload)
    toast.success("Employee updated")
    refetch()
  }

  async function handleDelete() {
    setDeleting(true)
    try {
      await employees.remove(id)
      toast.success("Employee deleted")
      navigate("/employees")
    } catch (err) {
      toast.error(err.message)
      setDeleting(false)
    }
  }

  async function handleToggle() {
    try {
      await employees.toggleStatus(id)
      toast.success("Status updated")
      refetch()
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function handleInvite() {
    try {
      await employees.sendInvitation(id)
      toast.success("Invitation sent")
    } catch (err) {
      toast.error(err.message)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner className="size-8" />
      </div>
    )
  }
  if (error) {
    return (
      <div>
        <BackLink />
        <ErrorState message={error.message} onRetry={refetch} />
      </div>
    )
  }

  return (
    <div>
      <BackLink />

      <Card className="mb-4 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground">
              {initials(emp.employee_first_name, emp.employee_last_name)}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                {fullName(emp.employee_first_name, emp.employee_last_name)}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                {emp.badge_id && <span>Badge {emp.badge_id}</span>}
                <Badge tone={emp.is_active ? "success" : "muted"}>{emp.is_active ? "Active" : "Inactive"}</Badge>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={handleInvite}>
              <Mail className="size-4" /> Invite
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setShowPwd(true)}>
              <KeyRound className="size-4" /> Set Password
            </Button>
            <Button variant="secondary" size="sm" onClick={handleToggle}>
              <Power className="size-4" /> {emp.is_active ? "Deactivate" : "Activate"}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setShowEdit(true)}>
              <Pencil className="size-4" /> Edit
            </Button>
            <Button variant="danger" size="sm" onClick={() => setShowDelete(true)}>
              <Trash2 className="size-4" /> Delete
            </Button>
          </div>
        </div>
      </Card>

      <div className="mb-4 flex gap-1 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition ${
              tab === t
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Profile" && <ProfileTab emp={emp} />}
      {tab === "Disciplinary" && <SubResourceTab id={id} type="disciplinary" />}
      {tab === "Bonus Points" && <SubResourceTab id={id} type="bonus" />}

      <EmployeeForm
        open={showEdit}
        onClose={() => setShowEdit(false)}
        onSubmit={handleUpdate}
        initial={emp}
        mode="edit"
      />
      <ConfirmDialog
        open={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete employee"
        message={`Are you sure you want to delete ${fullName(emp.employee_first_name, emp.employee_last_name)}? This cannot be undone.`}
        confirmLabel="Delete"
      />
      <SetPasswordModal open={showPwd} onClose={() => setShowPwd(false)} id={id} />
    </div>
  )
}

function BackLink() {
  return (
    <Link
      to="/employees"
      className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="size-4" /> Back to employees
    </Link>
  )
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm text-foreground">{value || "—"}</p>
    </div>
  )
}

function ProfileTab({ emp }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card className="p-5">
        <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
          <Mail className="size-4 text-primary" /> Contact
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Email" value={emp.email} />
          <Field label="Phone" value={emp.phone} />
          <Field label="Emergency Contact" value={emp.emergency_contact_name} />
          <Field label="Emergency Number" value={emp.emergency_contact} />
          <Field label="Relation" value={emp.emergency_contact_relation} />
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
          <MapPin className="size-4 text-primary" /> Address
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Address" value={emp.address} />
          <Field label="City" value={emp.city} />
          <Field label="State" value={emp.state} />
          <Field label="Country" value={emp.country} />
          <Field label="ZIP" value={emp.zip} />
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Personal</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Gender" value={emp.gender} />
          <Field label="Date of Birth" value={formatDate(emp.dob)} />
          <Field label="Marital Status" value={emp.marital_status} />
          <Field label="Children" value={emp.children} />
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Professional</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Qualification" value={emp.qualification} />
          <Field label="Experience" value={emp.experience != null ? `${emp.experience} yr` : null} />
          <Field label="Created" value={formatDateTime(emp.created_at)} />
        </div>
      </Card>
    </div>
  )
}

function SubResourceTab({ id, type }) {
  const fetcher = type === "disciplinary" ? employees.disciplinaryActions : employees.bonusPoints
  const { data, loading, error, refetch } = useAsync(() => fetcher(id), [id, type])
  const Icon = type === "disciplinary" ? Gavel : Award
  const rows = Array.isArray(data) ? data : data?.items || []

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    )
  }
  if (error) return <ErrorState message={error.message} onRetry={refetch} />
  if (!rows.length) {
    return (
      <Card className="flex flex-col items-center gap-2 py-12 text-center">
        <Icon className="size-7 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          No {type === "disciplinary" ? "disciplinary actions" : "bonus points"} recorded.
        </p>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {rows.map((r) => (
        <Card key={r.id} className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-foreground">
                {type === "disciplinary"
                  ? r.title || r.action || `Action #${r.id}`
                  : r.bonus_for || r.reason || `Bonus #${r.id}`}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{r.description || r.note || "—"}</p>
            </div>
            {type === "bonus" && r.points != null && <Badge tone="primary">{r.points} pts</Badge>}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{formatDate(r.created_at || r.date)}</p>
        </Card>
      ))}
    </div>
  )
}

function SetPasswordModal({ open, onClose, id }) {
  const toast = useToast()
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await employees.setPassword(id, { new_password: password })
      toast.success("Password updated")
      setPassword("")
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Set employee password">
      <form onSubmit={submit} className="flex flex-col gap-4">
        {error && <p className="text-sm text-danger">{error}</p>}
        <Input
          label="New password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            Set password
          </Button>
        </div>
      </form>
    </Modal>
  )
}
