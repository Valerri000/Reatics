let depth = 0
let undo: (() => void) | null = null

export function lockPageScroll() {
  if (depth === 0) {
    const body = document.body
    const gap = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    const pad = Number.parseFloat(previousPadding) || 0
    body.style.overflow = 'hidden'
    if (gap > 0) body.style.paddingRight = `${pad + gap}px`
    undo = () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
    }
  }
  depth += 1
  let released = false
  return () => {
    if (released) return
    released = true
    depth -= 1
    if (depth === 0 && undo) {
      const release = undo
      undo = null
      release()
    }
  }
}
