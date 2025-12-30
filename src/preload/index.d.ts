import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      counter: {
        get: () => Promise<number>
        increment: () => Promise<number>
        incrementRnd: () => Promise<number>
        decrement: () => Promise<number>
        decrementRnd: () => Promise<number>
        reset: () => Promise<number>
        onChanged: (listener: (count: number) => void) => () => void
      }
    }
  }
}
