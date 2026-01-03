import { useEffect, useState } from 'react'
import { Input } from './ui/input'

export function Search(): React.JSX.Element {
  const [query, setQuery] = useState('')

  useEffect(() => {
    let mounted = true
    window.api.query.get().then((value) => {
      if (mounted) {
        setQuery(value)
      }
    })

    const unsubscribe = window.api.query.onChanged((value) => {
      setQuery(value)
    })

    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  return (
    <div className="space-y-2">
      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase">Fruit Finder</p>
      <Input
        value={query}
        placeholder="Search fruit..."
        onChange={(event) => {
          const value = event.target.value
          void window.api.query.set(value)
        }}
      />
    </div>
  )
}
