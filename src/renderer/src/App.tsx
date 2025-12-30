import { useEffect, useState } from 'react'
import { Button } from './components/ui/button'

function App(): React.JSX.Element {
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
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 py-10 text-center">
      <div className="space-y-2">
        <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase">Count</p>
        <div className="text-6xl font-semibold tabular-nums">{count}</div>
      </div>
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" size="lg" onClick={() => window.api.counter.decrement()}>
            -1
          </Button>
          <Button variant="secondary" size="lg" onClick={() => window.api.counter.reset()}>
            Reset
          </Button>
          <Button variant="outline" size="lg" onClick={() => window.api.counter.increment()}>
            +1
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="default" size="lg" onClick={() => window.api.counter.decrementRnd()}>
            -RND
          </Button>
          <Button variant="default" size="lg" onClick={() => window.api.counter.incrementRnd()}>
            +RND
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
