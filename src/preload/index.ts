import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  query: {
    get: (): Promise<string> => ipcRenderer.invoke('query:get'),
    set: (query: string): Promise<string> => ipcRenderer.invoke('query:set', query),
    onChanged: (listener: (query: string) => void): (() => void) => {
      const handler = (_: IpcRendererEvent, query: string): void => listener(query)
      ipcRenderer.on('query:changed', handler)
      return () => ipcRenderer.removeListener('query:changed', handler)
    }
  },
  items: {
    getTop: (): Promise<string[]> => ipcRenderer.invoke('topItems:get'),
    onChanged: (listener: (items: string[]) => void): (() => void) => {
      const handler = (_: IpcRendererEvent, items: string[]): void => listener(items)
      ipcRenderer.on('topItems:changed', handler)
      return () => ipcRenderer.removeListener('topItems:changed', handler)
    }
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
