'use client'

import { useRouter } from 'next/navigation'
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { signOut, type AccountUser } from '@/lib/account'

export type AuthView = 'sign-in' | 'register' | 'reset' | 'success'

type AuthContextValue = {
  user: AccountUser | null
  view: AuthView | null
  token: string
  openSignIn: () => void
  openRegister: () => void
  openReset: () => void
  adoptResetToken: (value: string) => void
  close: () => void
  setView: (view: AuthView) => void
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
  const adoptResetToken = useCallback((value: string) => {
    setToken(value)
    setView('reset')
  }, [])
  const [names, setNames] = useState<{ firstName?: string | null; lastName?: string | null } | null>(null)
  const account = user && names ? { ...user, firstName: names.firstName, lastName: names.lastName } : user

  useEffect(() => {
    setNames(null)
  }, [user?.firstName, user?.lastName])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: account,
      view,
      token,
      openSignIn: () => setView('sign-in'),
      openRegister: () => setView('register'),
      openReset: () => setView('reset'),
      adoptResetToken,
      close: () => setView(null),
      setView,
      finishSignIn: () => {
        setView(null)
        router.refresh()
      },
      replaceUser: (next) => {
        setNames(next ? { firstName: next.firstName, lastName: next.lastName } : null)
      },
      signOutUser: async () => {
        await signOut()
        setNames(null)
        setView(null)
        router.refresh()
      },
    }),
    [account, adoptResetToken, router, token, view],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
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
