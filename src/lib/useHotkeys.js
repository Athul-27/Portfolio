import { useEffect, useRef } from 'react'

// Global keyboard shortcuts. Bind ONE window keydown listener for the
// component's lifetime; handlers are read from a ref that is refreshed on
// every render, so callbacks never go stale and we never re-bind.
export function useHotkeys(bindings) {
  const ref = useRef(bindings)
  ref.current = bindings

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return

      const target = e.target
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const handler = ref.current[k]
      if (handler) {
        e.preventDefault()
        handler(e)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}