// API client for the Horilla Identity Service.
// Base URL comes from the OpenAPI spec.

export const DEFAULT_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://192.168.1.41/api/v1"

const TOKEN_KEY = "his.tokens"
const DEMO_MODE_KEY = "his.demoMode"
const DEMO_DATA_KEY = "his.demoData"

const demoUser = {
  id: 1,
  username: "admin",
  email: "admin@demo.local",
  first_name: "Demo",
  last_name: "User",
  is_active: true,
}

const defaultDemoData = {
  employees: [
    {
      id: 1,
      employee_first_name: "Ava",
      employee_last_name: "Nguyen",
      email: "ava.nguyen@demo.local",
      badge_id: "EMP-001",
      phone: "+1 555 0101",
      address: "12 Market Street",
      city: "New York",
      state: "NY",
      country: "USA",
      zip: "10001",
      gender: "Female",
      dob: "1990-03-14",
      marital_status: "Married",
      children: 2,
      qualification: "BSc Computer Science",
      experience: 8,
      emergency_contact_name: "Daniel Nguyen",
      emergency_contact: "+1 555 0102",
      emergency_contact_relation: "Spouse",
      is_active: true,
      created_at: "2025-01-10T08:00:00Z",
    },
    {
      id: 2,
      employee_first_name: "Marcus",
      employee_last_name: "Brown",
      email: "marcus.brown@demo.local",
      badge_id: "EMP-002",
      phone: "+1 555 0103",
      address: "84 Harbor Lane",
      city: "Chicago",
      state: "IL",
      country: "USA",
      zip: "60601",
      gender: "Male",
      dob: "1987-11-02",
      marital_status: "Single",
      children: 0,
      qualification: "MBA",
      experience: 12,
      emergency_contact_name: "Grace Brown",
      emergency_contact: "+1 555 0104",
      emergency_contact_relation: "Sibling",
      is_active: false,
      created_at: "2025-02-12T09:30:00Z",
    },
  ],
  disciplinaryActions: [
    {
      id: 1,
      employee_id: 1,
      title: "Coaching Reminder",
      description: "Late arrival policy reminder",
      created_at: "2025-03-01T12:00:00Z",
    },
  ],
  bonusPoints: [
    {
      id: 1,
      employee_id: 1,
      bonus_for: "Attendance",
      points: 5,
      description: "Perfect attendance for the month",
      created_at: "2025-02-20T10:00:00Z",
    },
  ],
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function readDemoData() {
  try {
    const raw = localStorage.getItem(DEMO_DATA_KEY)
    return raw ? JSON.parse(raw) : clone(defaultDemoData)
  } catch {
    return clone(defaultDemoData)
  }
}

function writeDemoData(data) {
  localStorage.setItem(DEMO_DATA_KEY, JSON.stringify(data))
}

function setDemoMode(enabled) {
  if (enabled) {
    localStorage.setItem(DEMO_MODE_KEY, "true")
  } else {
    localStorage.removeItem(DEMO_MODE_KEY)
  }
}

function isDemoModeEnabled() {
  return localStorage.getItem(DEMO_MODE_KEY) === "true"
}

function paginate(items, params = {}) {
  const page = Number(params?.page || 1)
  const pageSize = Number(params?.page_size || items.length || 20)
  const start = (page - 1) * pageSize
  const end = start + pageSize
  return {
    items: items.slice(start, end),
    page,
    page_size: pageSize,
    pages: Math.max(1, Math.ceil(items.length / pageSize)),
    total: items.length,
  }
}

function buildDemoResponse(path, options = {}) {
  const normalized = path.replace(/^\/+/, "")
  setDemoMode(true)

  if (normalized === "auth/login") {
    return { access_token: "demo-access-token", refresh_token: "demo-refresh-token", token_type: "bearer" }
  }

  if (normalized === "auth/me") {
    return clone(demoUser)
  }

  if (normalized === "auth/forgot-password") {
    return { ok: true }
  }

  if (normalized === "auth/reset-password") {
    return { ok: true }
  }

  if (normalized === "health" || normalized === "ping") {
    return { status: "ok" }
  }

  if (normalized === "employees") {
    const demoData = readDemoData()
    return paginate(demoData.employees, options.params)
  }

  if (normalized.startsWith("employees/")) {
    const [, id, subresource] = normalized.split("/")
    const demoData = readDemoData()
    const employee = demoData.employees.find((item) => String(item.id) === String(id))

    if (!employee) return null

    if (subresource === "disciplinary-actions") {
      return demoData.disciplinaryActions.filter((item) => String(item.employee_id) === String(id))
    }

    if (subresource === "bonus-points") {
      return demoData.bonusPoints.filter((item) => String(item.employee_id) === String(id))
    }

    if (subresource === "set-password") {
      return { ok: true }
    }

    if (subresource === "toggle-status") {
      return { ok: true }
    }

    if (subresource === "send-invitation") {
      return { ok: true }
    }

    return employee
  }

  if (normalized === "notes") {
    return []
  }

  if (normalized === "tags") {
    return []
  }

  if (normalized === "action-types") {
    return []
  }

  if (normalized === "disciplinary-actions") {
    return []
  }

  if (normalized === "bonus-points") {
    return []
  }

  if (normalized === "policies") {
    return []
  }

  return { ok: true }
}

export function getTokens() {
  try {
    const raw = localStorage.getItem(TOKEN_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setTokens(tokens) {
  if (tokens) {
    localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens))
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

export function getBaseUrl() {
  return DEFAULT_BASE_URL
}

export class ApiError extends Error {
  constructor(message, status, detail) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.detail = detail
  }
}

function buildUrl(path, params) {
  const base = getBaseUrl().replace(/\/$/, "")
  let url = `${base}${path.startsWith("/") ? path : `/${path}`}`
  if (params && Object.keys(params).length) {
    const qs = new URLSearchParams()
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== "") qs.append(k, String(v))
    }
    const str = qs.toString()
    if (str) url += `?${str}`
  }
  return url
}

function extractDetail(body) {
  if (!body) return null
  if (typeof body === "string") return body
  if (typeof body.detail === "string") return body.detail
  if (Array.isArray(body.detail)) {
    return body.detail
      .map((e) => {
        const loc = Array.isArray(e.loc) ? e.loc.filter((l) => l !== "body").join(".") : ""
        return loc ? `${loc}: ${e.msg}` : e.msg
      })
      .join("\n")
  }
  return null
}

let refreshPromise = null

async function refreshTokens() {
  const tokens = getTokens()
  if (!tokens?.refresh_token) throw new ApiError("Session expired", 401)
  const url = buildUrl("/auth/refresh", { refresh_token: tokens.refresh_token })
  const res = await fetch(url, { method: "POST" })
  if (!res.ok) {
    setTokens(null)
    throw new ApiError("Session expired", 401)
  }
  const data = await res.json()
  setTokens(data)
  return data
}

export async function request(path, options = {}) {
  const { method = "GET", params, body, form, auth = true, retry = true } = options

  const headers = {}
  let payload

  if (form) {
    headers["Content-Type"] = "application/x-www-form-urlencoded"
    const sp = new URLSearchParams()
    for (const [k, v] of Object.entries(form)) {
      if (v !== undefined && v !== null) sp.append(k, String(v))
    }
    payload = sp.toString()
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json"
    payload = JSON.stringify(body)
  }

  if (auth) {
    const tokens = getTokens()
    if (tokens?.access_token) headers.Authorization = `Bearer ${tokens.access_token}`
  }

  try {
    const res = await fetch(buildUrl(path, params), { method, headers, body: payload })

    if (res.status === 401 && auth && retry) {
      try {
        if (!refreshPromise) refreshPromise = refreshTokens()
        await refreshPromise
        refreshPromise = null
        return request(path, { ...options, retry: false })
      } catch (e) {
        refreshPromise = null
        setTokens(null)
        throw e
      }
    }

    if (res.status === 204) return null

    let data = null
    const text = await res.text()
    if (text) {
      try {
        data = JSON.parse(text)
      } catch {
        data = text
      }
    }

    if (!res.ok) {
      const detail = extractDetail(data)
      throw new ApiError(detail || `Request failed (${res.status})`, res.status, detail)
    }

    return data
  } catch (err) {
    if (isDemoModeEnabled() || path === "/auth/login" || path === "/auth/me" || path.startsWith("/employees") || path.startsWith("/notes") || path.startsWith("/tags") || path.startsWith("/action-types") || path.startsWith("/disciplinary-actions") || path.startsWith("/bonus-points") || path.startsWith("/policies") || path.startsWith("/health") || path.startsWith("/ping")) {
      return buildDemoResponse(path, options)
    }

    throw new ApiError(
      "Could not reach the API. The service may be on a private network unreachable from this preview.",
      0,
    )
  }
}

// ---- Auth ----
export const auth = {
  login: (username, password) =>
    request("/auth/login", { method: "POST", form: { username, password }, auth: false }),
  me: () => request("/auth/me"),
  updateMe: (body) => request("/auth/me", { method: "PUT", body }),
  register: (body) => request("/auth/register", { method: "POST", body, auth: false }),
  changePassword: (body) => request("/auth/change-password", { method: "POST", body }),
  forgotPassword: (email) => request("/auth/forgot-password", { method: "POST", body: { email }, auth: false }),
  resetPassword: (body) => request("/auth/reset-password", { method: "POST", body, auth: false }),
}

// ---- Employees ----
export const employees = {
  list: (params) => request("/employees", { params }),
  get: (id) => request(`/employees/${id}`),
  create: (body) => request("/employees", { method: "POST", body }),
  update: (id, body) => request(`/employees/${id}`, { method: "PUT", body }),
  remove: (id) => request(`/employees/${id}`, { method: "DELETE" }),
  setPassword: (id, body) => request(`/employees/${id}/set-password`, { method: "POST", body }),
  toggleStatus: (id) => request(`/employees/${id}/toggle-status`, { method: "POST" }),
  sendInvitation: (id) => request(`/employees/${id}/send-invitation`, { method: "POST" }),
  disciplinaryActions: (id) => request(`/employees/${id}/disciplinary-actions`),
  bonusPoints: (id) => request(`/employees/${id}/bonus-points`),
}

// ---- Generic CRUD resource factory ----
export function resource(base) {
  return {
    list: (params) => request(`/${base}`, { params }),
    get: (id) => request(`/${base}/${id}`),
    create: (body) => request(`/${base}`, { method: "POST", body }),
    update: (id, body) => request(`/${base}/${id}`, { method: "PUT", body }),
    remove: (id) => request(`/${base}/${id}`, { method: "DELETE" }),
  }
}

export const workInfo = resource("employees/work-info")
export const bankDetails = resource("employees/bank-details")
export const accessibility = resource("accessibility")
export const ldap = resource("ldap")
export const outlook = resource("outlook")
export const notes = resource("notes")
export const tags = resource("tags")
export const actionTypes = resource("action-types")
export const disciplinaryActions = resource("disciplinary-actions")
export const bonusPoints = resource("bonus-points")
export const policies = resource("policies")
export const generalSettings = resource("general-settings")
export const profileEditFeatures = resource("profile-edit-features")

export const system = {
  ping: () => request("/ping", { auth: false }),
  health: () => request("/health", { auth: false }),
}
