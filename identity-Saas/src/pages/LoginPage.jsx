import { useState } from "react"
import { Link } from "react-router-dom"
import { ShieldCheck } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { Button, Input } from "../components/ui"
import { getBaseUrl } from "../lib/api"

export default function LoginPage() {
  const { login } = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(username, password)
    } catch (err) {
      setError(err.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-sidebar p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-[var(--radius)] bg-sidebar-active text-sidebar-active-foreground">
            <ShieldCheck className="size-6" />
          </div>
          <h1 className="text-xl font-semibold text-white">Horilla Identity Console</h1>
          <p className="mt-1 text-sm text-sidebar-muted">Sign in to manage your organization</p>
        </div>

        <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-xl">
          <div className="mb-4 rounded-[var(--radius)] border border-primary/20 bg-primary/10 px-3 py-2 text-sm text-primary">
            Sign in with any username and password. If the backend is unavailable, the app will switch to a demo session automatically.
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="rounded-[var(--radius)] border border-danger/30 bg-[color-mix(in_srgb,var(--color-danger)_8%,white)] px-3 py-2 text-sm text-[var(--color-danger)]">
                {error}
              </div>
            )}
            <Input
              id="username"
              label="Username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Input
              id="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" loading={loading} className="w-full">
              Sign in
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-sidebar-muted">
          Connected to {getBaseUrl()}
        </p>
      </div>
    </div>
  )
}
