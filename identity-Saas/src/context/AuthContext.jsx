import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { auth as authApi, getTokens, setTokens } from "../lib/api"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function bootstrap() {
      const tokens = getTokens()
      if (!tokens?.access_token) {
        setLoading(false)
        return
      }
      try {
        const me = await authApi.me()
        if (active) setUser(me)
      } catch {
        setTokens(null)
      } finally {
        if (active) setLoading(false)
      }
    }
    bootstrap()
    return () => {
      active = false
    }
  }, [])

  const login = async (username, password) => {
    const tokens = await authApi.login(username, password)
    setTokens(tokens)
    const me = await authApi.me()
    setUser(me)
    return me
  }

  const logout = () => {
    setTokens(null)
    setUser(null)
  }

  const refreshUser = async () => {
    const me = await authApi.me()
    setUser(me)
    return me
  }

  const value = useMemo(
    () => ({ user, loading, login, logout, refreshUser, setUser }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
