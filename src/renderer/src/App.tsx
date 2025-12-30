import { CounterControls, CounterDisplay } from './components'
import { useSystemTheme } from './hooks/use-system-theme'

function App(): React.JSX.Element {
  useSystemTheme()

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 py-10 text-center">
      <CounterDisplay />
      <CounterControls />
    </div>
  )
}

export default App
