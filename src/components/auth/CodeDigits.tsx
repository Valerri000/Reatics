'use client'

import React, { useEffect, useRef } from 'react'

type CodeDigitsProps = {
  digits: string[]
  error?: string
  onDigits: (digits: string[]) => void
}

export function CodeDigits({ digits, error, onDigits }: CodeDigitsProps) {
  const boxes = useRef<Array<HTMLInputElement | null>>([])

  useEffect(() => {
    boxes.current[0]?.focus()
  }, [])

  function write(index: number, text: string) {
    const incoming = text.replace(/\D/g, '')
    if (!incoming) {
      const next = digits.slice()
      next[index] = ''
      onDigits(next)
      return
    }
    const next = digits.slice()
    const room = 6 - index
    const chars = incoming.slice(0, room).split('')
    chars.forEach((char, offset) => {
      next[index + offset] = char
    })
    onDigits(next)
    const focusAt = Math.min(index + chars.length, 5)
    boxes.current[focusAt]?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>, index: number) {
    if (event.key === 'Backspace') {
      event.preventDefault()
      if (digits[index]) {
        const next = digits.slice()
        next[index] = ''
        onDigits(next)
        return
      }
      if (index === 0) return
      const next = digits.slice()
      next[index - 1] = ''
      onDigits(next)
      boxes.current[index - 1]?.focus()
      return
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      boxes.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault()
      boxes.current[index + 1]?.focus()
    }
  }

  return (
    <div>
      <span className="mb-2 block px-1 text-[10px] font-black uppercase tracking-widest text-slate">
        Verification code
      </span>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: 'repeat(6, minmax(0, 1fr))' }}
        role="group"
        aria-label="Verification code"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(node) => {
              boxes.current[index] = node
            }}
            name={`code-${index + 1}`}
            value={digit}
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            aria-label={`Digit ${index + 1}`}
            aria-invalid={Boolean(error)}
            className={`h-14 w-full min-w-0 rounded-2xl bg-sand px-0 text-center text-xl font-black text-ink outline-none focus:ring-2 focus:ring-brand ${
              error ? 'border-2 border-brand' : 'border border-transparent'
            }`}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => write(index, event.target.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            onPaste={(event) => {
              event.preventDefault()
              write(index, event.clipboardData.getData('text'))
            }}
          />
        ))}
      </div>
      {error ? <p className="mt-2 px-1 text-sm text-brand">{error}</p> : null}
    </div>
  )
}
