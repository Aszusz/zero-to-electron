import { useEffect, useState } from 'react'

export function CounterDisplay(): React.JSX.Element {
  const [count, setCount] = useState<number>(0)

  useEffect(() => {
    let mounted = true
    window.api.counter.get().then((value) => {
      if (mounted) {
        setCount(value)
      }
    })
    const unsubscribe = window.api.counter.onChanged((value) => {
      setCount(value)
    })
    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  return (
    <div className="space-y-2">
      <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase">Count</p>
      <div className="text-6xl font-semibold tabular-nums">{count}</div>
    </div>
  )
}
