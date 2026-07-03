import { useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { ShieldCheck, ArrowLeft } from "lucide-react"
import { auth } from "../lib/api"
import { useToast } from "../context/ToastContext"
import { Button, Input } from "../components/ui"

export default function ResetPasswordPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [token, setToken] = useState(params.get("token") || "")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError("Passwords do not match")
      return
    }
    setLoading(true)
    try {
      await auth.resetPassword({ token, new_password: password })
      toast.success("Password reset successfully. You can now sign in.")
      navigate("/login")
    } catch (err) {
      setError(err.message || "Could not reset password")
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
          <h1 className="text-xl font-semibold text-white">Set a new password</h1>
          <p className="mt-1 text-sm text-sidebar-muted">Enter the token from your reset email</p>
        </div>

        <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="rounded-[var(--radius)] border border-danger/30 bg-[color-mix(in_srgb,var(--color-danger)_8%,white)] px-3 py-2 text-sm text-[var(--color-danger)]">
                {error}
              </div>
            )}
            <Input id="token" label="Reset token" value={token} onChange={(e) => setToken(e.target.value)} required />
            <Input
              id="password"
              label="New password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Input
              id="confirm"
              label="Confirm new password"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
            <Button type="submit" loading={loading} className="w-full">
              Reset password
            </Button>
          </form>
        </div>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-sidebar-muted hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to sign in
        </Link>
      </div>
    </div>
  )
}
