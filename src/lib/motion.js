import { useEffect, useRef } from 'react'
import { createScope } from 'animejs'

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION_QUERY).matches
}

export function useAnimeScope(setup) {
  const root = useRef(null)
  const setupRef = useRef(setup)
  setupRef.current = setup

  useEffect(() => {
    const scope = createScope({
      root,
      mediaQueries: { reduceMotion: REDUCED_MOTION_QUERY },
    })
    scope.add((self) => {
      if (!self.matches.reduceMotion) setupRef.current(self)
    })
    return () => scope.revert()
  }, [])

  return root
}