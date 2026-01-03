import { FruitList } from './components/FruitList'
import { Search } from './components/Search'
import { useSystemTheme } from './hooks/use-system-theme'

function App(): React.JSX.Element {
  useSystemTheme()

  return (
    <div className="flex min-h-svh flex-col items-center justify-start gap-8 px-6 pt-12 pb-10 text-center">
      <div className="w-full max-w-xl space-y-6 text-left">
        <Search />
        <FruitList />
      </div>
    </div>
  )
}

export default App
