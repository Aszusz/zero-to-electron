import { Button } from './ui/button'

export function CounterControls(): React.JSX.Element {
  return (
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
  )
}
