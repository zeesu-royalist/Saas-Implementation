import { useState } from "react"
import { Modal, Input, Select, Button } from "./ui"

const empty = {
  employee_first_name: "",
  employee_last_name: "",
  email: "",
  phone: "",
  badge_id: "",
  gender: "male",
  dob: "",
  marital_status: "single",
  qualification: "",
  experience: "",
  children: "",
  address: "",
  city: "",
  state: "",
  country: "",
  zip: "",
  emergency_contact: "",
  emergency_contact_name: "",
  emergency_contact_relation: "",
  password: "",
}

export default function EmployeeForm({ open, onClose, onSubmit, initial, mode = "create" }) {
  const [form, setForm] = useState(() => ({ ...empty, ...sanitize(initial) }))
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  function sanitizeReset() {
    setForm({ ...empty, ...sanitize(initial) })
    setError(null)
  }

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const payload = {
      employee_first_name: form.employee_first_name,
      employee_last_name: form.employee_last_name || null,
      email: form.email,
      phone: form.phone,
      badge_id: form.badge_id || null,
      gender: form.gender || null,
      dob: form.dob || null,
      marital_status: form.marital_status || null,
      qualification: form.qualification || null,
      experience: form.experience === "" ? null : Number(form.experience),
      children: form.children === "" ? null : Number(form.children),
      address: form.address || null,
      city: form.city || null,
      state: form.state || null,
      country: form.country || null,
      zip: form.zip || null,
      emergency_contact: form.emergency_contact || null,
      emergency_contact_name: form.emergency_contact_name || null,
      emergency_contact_relation: form.emergency_contact_relation || null,
    }
    if (mode === "create" && form.password) payload.password = form.password
    try {
      await onSubmit(payload)
      onClose()
    } catch (err) {
      setError(err.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        sanitizeReset()
        onClose()
      }}
      title={mode === "create" ? "Add Employee" : "Edit Employee"}
      size="xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {error && (
          <div className="whitespace-pre-line rounded-[var(--radius)] border border-danger/30 bg-[color-mix(in_srgb,var(--color-danger)_8%,white)] px-3 py-2 text-sm text-[var(--color-danger)]">
            {error}
          </div>
        )}

        <Section title="Personal">
          <Input label="First name *" value={form.employee_first_name} onChange={(e) => set("employee_first_name", e.target.value)} required />
          <Input label="Last name" value={form.employee_last_name} onChange={(e) => set("employee_last_name", e.target.value)} />
          <Select label="Gender" value={form.gender} onChange={(e) => set("gender", e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Select>
          <Input label="Date of birth" type="date" value={form.dob || ""} onChange={(e) => set("dob", e.target.value)} />
          <Select label="Marital status" value={form.marital_status} onChange={(e) => set("marital_status", e.target.value)}>
            <option value="single">Single</option>
            <option value="married">Married</option>
            <option value="divorced">Divorced</option>
            <option value="widowed">Widowed</option>
          </Select>
          <Input label="Children" type="number" min="0" value={form.children} onChange={(e) => set("children", e.target.value)} />
        </Section>

        <Section title="Contact">
          <Input label="Email *" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required />
          <Input label="Phone *" value={form.phone} onChange={(e) => set("phone", e.target.value)} required />
          <Input label="Badge ID" value={form.badge_id} onChange={(e) => set("badge_id", e.target.value)} />
        </Section>

        <Section title="Address">
          <Input label="Address" value={form.address} onChange={(e) => set("address", e.target.value)} />
          <Input label="City" value={form.city} onChange={(e) => set("city", e.target.value)} />
          <Input label="State" value={form.state} onChange={(e) => set("state", e.target.value)} />
          <Input label="Country" value={form.country} onChange={(e) => set("country", e.target.value)} />
          <Input label="ZIP" value={form.zip} onChange={(e) => set("zip", e.target.value)} />
        </Section>

        <Section title="Professional">
          <Input label="Qualification" value={form.qualification} onChange={(e) => set("qualification", e.target.value)} />
          <Input label="Experience (years)" type="number" min="0" value={form.experience} onChange={(e) => set("experience", e.target.value)} />
        </Section>

        <Section title="Emergency Contact">
          <Input label="Contact name" value={form.emergency_contact_name} onChange={(e) => set("emergency_contact_name", e.target.value)} />
          <Input label="Contact number" value={form.emergency_contact} onChange={(e) => set("emergency_contact", e.target.value)} />
          <Input label="Relation" value={form.emergency_contact_relation} onChange={(e) => set("emergency_contact_relation", e.target.value)} />
        </Section>

        {mode === "create" && (
          <Section title="Account">
            <Input
              label="Initial password (optional)"
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
            />
          </Section>
        )}

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {mode === "create" ? "Create employee" : "Save changes"}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </div>
  )
}

function sanitize(obj) {
  if (!obj) return {}
  const out = {}
  for (const [k, v] of Object.entries(obj)) {
    out[k] = v === null || v === undefined ? "" : v
  }
  return out
}
