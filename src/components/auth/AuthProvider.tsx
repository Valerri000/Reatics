'use client'

import { useRouter } from 'next/navigation'
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

import { AuthBusy } from '@/components/auth/AuthBusy'
import { signOut, type AccountUser } from '@/lib/account'

export type AuthView = 'sign-in' | 'register' | 'reset' | 'success'

type AuthContextValue = {
  user: AccountUser | null
  view: AuthView | null
  token: string
  busy: boolean
  openSignIn: () => void
  openRegister: () => void
  openReset: () => void
  adoptResetToken: (value: string) => void
  close: () => void
  setView: (view: AuthView) => void
  markBusy: () => void
  clearBusy: () => void
  finishSignIn: () => void
  replaceUser: (user: AccountUser | null) => void
  signOutUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({
  user,
  initialToken = '',
  children,
}: {
  user: AccountUser | null
  initialToken?: string
  children: React.ReactNode
}) {
  const router = useRouter()
  const [view, setView] = useState<AuthView | null>(initialToken ? 'reset' : null)
  const [token, setToken] = useState(initialToken)
  const [busy, setBusy] = useState(false)
  const busyRef = useRef(false)
  const seenId = useRef<number | null>(user?.id ?? null)
  const adoptResetToken = useCallback((value: string) => {
    setToken(value)
    setView('reset')
  }, [])
  const [names, setNames] = useState<{ firstName?: string | null; lastName?: string | null } | null>(null)
  const account = user && names ? { ...user, firstName: names.firstName, lastName: names.lastName } : user

  const setAuthBusy = useCallback((value: boolean) => {
    busyRef.current = value
    setBusy(value)
  }, [])

  useEffect(() => {
    setNames(null)
  }, [user?.firstName, user?.lastName])

  useEffect(() => {
    const next = user?.id ?? null
    if (busyRef.current && seenId.current !== next) setAuthBusy(false)
    seenId.current = next
  }, [setAuthBusy, user?.id])

  useEffect(() => {
    if (!busy) return
    const timer = window.setTimeout(() => setAuthBusy(false), 30000)
    return () => window.clearTimeout(timer)
  }, [busy, setAuthBusy])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: account,
      view,
      token,
      busy,
      openSignIn: () => {
        if (busyRef.current) return
        setView('sign-in')
      },
      openRegister: () => setView('register'),
      openReset: () => setView('reset'),
      adoptResetToken,
      close: () => setView(null),
      setView,
      markBusy: () => setAuthBusy(true),
      clearBusy: () => setAuthBusy(false),
      finishSignIn: () => {
        setAuthBusy(true)
        setView(null)
        router.refresh()
      },
      replaceUser: (next) => {
        setNames(next ? { firstName: next.firstName, lastName: next.lastName } : null)
      },
      signOutUser: async () => {
        if (busyRef.current) return
        setAuthBusy(true)
        try {
          await signOut()
          setNames(null)
          setView(null)
          router.refresh()
        } catch {
          setAuthBusy(false)
        }
      },
    }),
    [account, adoptResetToken, busy, router, setAuthBusy, token, view],
  )

  return (
    <AuthContext.Provider value={value}>
      {busy ? <AuthBusy /> : null}
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) {
    throw new Error('AuthProvider missing')
  }
  return value
}

export function useOptionalAuth() {
  return useContext(AuthContext)
}
