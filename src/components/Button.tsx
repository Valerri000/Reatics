import React from 'react'

const variants = {
  primary:
    'bg-brand text-white hover:bg-brand-deep active:bg-brand-deep disabled:bg-brand-deep disabled:text-white disabled:hover:bg-brand-deep',
  secondary:
    'border-2 border-accent bg-transparent text-accent hover:bg-accent hover:text-white active:bg-accent active:text-white disabled:border-line disabled:bg-line disabled:text-placeholder disabled:hover:bg-line',
} as const

type ButtonProps = {
  variant?: keyof typeof variants
  href?: string
  children: React.ReactNode
  className?: string
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'className'>

export function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-bold transition-colors disabled:cursor-wait md:h-14 ${variants[variant]} ${className}`

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
