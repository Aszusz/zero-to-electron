import { Button } from './components/ui/button'
import Versions from './components/Versions'

function App(): React.JSX.Element {
  return (
    <>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <div className="flex min-h-svh flex-col items-center justify-center">
        <Button>Click me</Button>
      </div>
      <Versions></Versions>
    </>
  )
}

export default App
