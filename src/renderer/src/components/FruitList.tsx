import { useEffect, useState } from 'react'
import { ListItem } from './ui/list-item'

export function FruitList(): React.JSX.Element {
  const [items, setItems] = useState<string[]>([])

  useEffect(() => {
    let mounted = true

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
    <div className="min-h-72 space-y-3">
      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase">Top 10 Matches</p>
      <ul className="grid min-h-56 gap-2">
        {items.length === 0 ? (
          <ListItem className="text-muted-foreground">No matches yet.</ListItem>
        ) : (
          items.map((item) => <ListItem key={item}>{item}</ListItem>)
        )}
      </ul>
    </div>
  )
}
