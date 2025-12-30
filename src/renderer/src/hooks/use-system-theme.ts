import { useEffect } from 'react'

/**
 * Syncs the document's dark class with the OS theme using prefers-color-scheme.
 */
export function useSystemTheme(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = (isDark: boolean): void => {
      document.documentElement.classList.toggle('dark', isDark)
    }

    applyTheme(mediaQuery.matches)
    const handler = (event: MediaQueryListEvent): void => applyTheme(event.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])
}
