import { IDLE_TIMEOUT_MS, LOCK_DURATION_MS, MAX_LOGIN_ATTEMPTS, MAX_SESSION_MS } from '@/lib/session'

export function securitySessionRules() {
  return {
    attempts: MAX_LOGIN_ATTEMPTS,
    lockMinutes: LOCK_DURATION_MS / 60000,
    sessionHours: MAX_SESSION_MS / 3600000,
    idleMinutes: IDLE_TIMEOUT_MS / 60000,
  }
}
