import { cn } from "../lib/utils"
import { Loader2, X } from "lucide-react"
import { useEffect } from "react"

export function Button({ variant = "primary", size = "md", className, loading, children, disabled, ...props }) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    secondary: "bg-card text-foreground border border-border hover:bg-muted",
    ghost: "text-foreground hover:bg-muted",
    danger: "bg-danger text-danger-foreground hover:opacity-90",
    subtle: "bg-accent text-accent-foreground hover:opacity-90",
  }
  const sizes = {
    sm: "h-8 px-3 text-sm gap-1.5",
    md: "h-10 px-4 text-sm gap-2",
    lg: "h-11 px-5 text-base gap-2",
    icon: "h-9 w-9",
  }
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-[var(--radius)] font-medium transition disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

export function Input({ className, label, error, id, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          "h-10 w-full rounded-[var(--radius)] border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          error && "border-danger focus-visible:ring-danger",
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  )
}

export function Textarea({ className, label, id, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={cn(
          "min-h-24 w-full rounded-[var(--radius)] border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
        {...props}
      />
    </div>
  )
}

export function Select({ className, label, id, children, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <select
        id={id}
        className={cn(
          "h-10 w-full rounded-[var(--radius)] border border-input bg-card px-3 text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}

export function Checkbox({ label, id, className, ...props }) {
  return (
    <label htmlFor={id} className={cn("flex items-center gap-2 text-sm text-foreground cursor-pointer", className)}>
      <input
        id={id}
        type="checkbox"
        className="size-4 rounded border-input text-primary focus:ring-ring accent-[var(--color-primary)]"
        {...props}
      />
      {label}
    </label>
  )
}

export function Card({ className, children }) {
  return (
    <div className={cn("rounded-[var(--radius)] border border-border bg-card", className)}>{children}</div>
  )
}

export function Badge({ children, tone = "muted", className, style }) {
  const tones = {
    muted: "bg-muted text-muted-foreground",
    success: "bg-[color-mix(in_srgb,var(--color-success)_15%,white)] text-[var(--color-success)]",
    danger: "bg-[color-mix(in_srgb,var(--color-danger)_15%,white)] text-[var(--color-danger)]",
    warning: "bg-[color-mix(in_srgb,var(--color-warning)_18%,white)] text-[var(--color-warning)]",
    primary: "bg-accent text-accent-foreground",
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
      style={style}
    >
      {children}
    </span>
  )
}

export function Modal({ open, onClose, title, children, size = "md" }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.()
    }
    if (open) document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null
  const sizes = { md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8">
      <div
        className={cn("w-full rounded-[var(--radius)] border border-border bg-card shadow-xl", sizes[size])}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  )
}

export function Spinner({ className }) {
  return <Loader2 className={cn("size-5 animate-spin text-muted-foreground", className)} aria-label="Loading" />
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius)] border border-dashed border-border bg-card px-6 py-14 text-center">
      {Icon && <Icon className="size-8 text-muted-foreground" aria-hidden="true" />}
      <div>
        <p className="font-medium text-foreground">{title}</p>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-[var(--radius)] border border-danger/30 bg-[color-mix(in_srgb,var(--color-danger)_8%,white)] px-4 py-3 text-sm text-[var(--color-danger)]">
      <p className="whitespace-pre-line font-medium">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-2 text-xs font-semibold underline">
          Try again
        </button>
      )}
    </div>
  )
}
