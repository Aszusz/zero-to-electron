import { useEffect, useState } from 'react'
import { Input } from './components/ui/input'
import { ListItem } from './components/ui/list-item'
import { useSystemTheme } from './hooks/use-system-theme'

function App(): React.JSX.Element {
  useSystemTheme()
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<string[]>([])

  useEffect(() => {
    let mounted = true

    window.api.query.get().then((value) => {
      if (mounted) {
        setQuery(value)
      }
    })

    window.api.items.getTop().then((value) => {
      if (mounted) {
        setItems(value)
      }
    })

    const unsubscribe = window.api.items.onChanged((value) => {
      setItems(value)
    })

    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 py-10 text-center">
      <div className="w-full max-w-xl space-y-6 text-left">
        <div className="space-y-2">
          <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase">Fruit Finder</p>
          <Input
            value={query}
            placeholder="Search fruit..."
            onChange={(event) => {
              const value = event.target.value
              setQuery(value)
              void window.api.query.set(value)
            }}
          />
        </div>
        <div className="space-y-3">
          <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase">Top 10 Matches</p>
          {items.length === 0 ? (
            <div className="text-muted-foreground text-sm">No matches yet.</div>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {items.map((item) => (
                <ListItem key={item}>{item}</ListItem>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
