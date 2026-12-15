import React from 'react'

export function AuthBusy() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[80]" role="status" aria-live="polite">
      <span className="auth-busy-label">Please wait</span>
      <div className="overflow-hidden" style={{ height: 2, background: 'rgba(37,99,235,0.18)' }}>
        <div className="auth-busy-bar bg-brand" style={{ width: '33%', height: '100%' }} />
      </div>
    </div>
  )
}

export function AuthSpinner({ light = false }: { light?: boolean }) {
  return (
    <span
      className="auth-spin inline-block h-4 w-4 shrink-0 rounded-full border-2"
      style={{
        borderColor: light ? 'rgba(255,255,255,0.35)' : 'rgba(37,99,235,0.25)',
        borderTopColor: light ? '#ffffff' : '#2563eb',
      }}
      aria-hidden="true"
    />
  )
}
