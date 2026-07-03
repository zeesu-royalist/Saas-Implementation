import { createContext, useCallback, useContext, useState } from "react"
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react"
import { cn } from "../lib/utils"

const ToastContext = createContext(null)

let idCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const push = useCallback(
    (message, tone = "info") => {
      const id = ++idCounter
      setToasts((t) => [...t, { id, message, tone }])
      setTimeout(() => remove(id), 4000)
    },
    [remove],
  )

  const toast = {
    success: (m) => push(m, "success"),
    error: (m) => push(m, "error"),
    info: (m) => push(m, "info"),
  }

  const icons = { success: CheckCircle2, error: AlertCircle, info: Info }
  const colors = {
    success: "text-[var(--color-success)]",
    error: "text-[var(--color-danger)]",
    info: "text-primary",
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
        {toasts.map((t) => {
          const Icon = icons[t.tone]
          return (
            <div
              key={t.id}
              className="pointer-events-auto flex items-start gap-3 rounded-[var(--radius)] border border-border bg-card px-4 py-3 shadow-lg"
              role="status"
            >
              <Icon className={cn("mt-0.5 size-5 shrink-0", colors[t.tone])} aria-hidden="true" />
              <p className="flex-1 whitespace-pre-line text-sm text-foreground">{t.message}</p>
              <button
                onClick={() => remove(t.id)}
                aria-label="Dismiss"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error("useToast must be used within ToastProvider")
  return ctx
}
