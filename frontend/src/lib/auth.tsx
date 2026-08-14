import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { clearToken, getToken, setToken } from './api'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken())

  const signedIn = useCallback((next: string) => {
    setToken(next)
    setTokenState(next)
  }, [])

  const signedOut = useCallback(() => {
    clearToken()
    setTokenState(null)
  }, [])

  const value = useMemo(
    () => ({ token, isAuthenticated: Boolean(token), signedIn, signedOut }),
    [token, signedIn, signedOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
