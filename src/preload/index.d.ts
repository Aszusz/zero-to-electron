import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      query: {
        get: () => Promise<string>
        set: (query: string) => Promise<string>
        onChanged: (listener: (query: string) => void) => () => void
      }
      items: {
        getTop: () => Promise<string[]>
        onChanged: (listener: (items: string[]) => void) => () => void
      }
    }
  }
}
