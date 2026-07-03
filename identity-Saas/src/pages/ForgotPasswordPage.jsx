import { useState } from "react"
import { Link } from "react-router-dom"
import { ShieldCheck, ArrowLeft, MailCheck } from "lucide-react"
import { auth } from "../lib/api"
import { Button, Input } from "../components/ui"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await auth.forgotPassword(email)
      setSent(true)
    } catch (err) {
      setError(err.message || "Could not send reset link")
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
          <h1 className="text-xl font-semibold text-white">Reset your password</h1>
          <p className="mt-1 text-sm text-sidebar-muted">We&apos;ll email you a reset link</p>
        </div>

        <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-xl">
          {sent ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <MailCheck className="size-10 text-[var(--color-success)]" />
              <p className="text-sm text-foreground">
                If an account exists for <span className="font-medium">{email}</span>, a reset link has been sent.
              </p>
              <Link to="/reset-password" className="text-sm font-medium text-primary hover:underline">
                I have a reset token
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="rounded-[var(--radius)] border border-danger/30 bg-[color-mix(in_srgb,var(--color-danger)_8%,white)] px-3 py-2 text-sm text-[var(--color-danger)]">
                  {error}
                </div>
              )}
              <Input
                id="email"
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" loading={loading} className="w-full">
                Send reset link
              </Button>
            </form>
          )}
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
