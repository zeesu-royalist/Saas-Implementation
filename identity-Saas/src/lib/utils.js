import { clsx } from "clsx"

export function cn(...inputs) {
  return clsx(inputs)
}

export function formatDate(value, opts) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleDateString(undefined, opts ?? { year: "numeric", month: "short", day: "numeric" })
}

export function formatDateTime(value) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function fullName(first, last) {
  return [first, last].filter(Boolean).join(" ").trim() || "—"
}

export function initials(first, last) {
  const a = (first || "").trim()
  const b = (last || "").trim()
  const out = `${a.charAt(0)}${b.charAt(0)}`.toUpperCase()
  return out || "?"
}
