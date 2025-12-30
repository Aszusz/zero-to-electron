import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  counter: {
    get: (): Promise<number> => ipcRenderer.invoke('counter:get'),
    increment: (): Promise<number> => ipcRenderer.invoke('counter:increment'),
    incrementRnd: (): Promise<number> => ipcRenderer.invoke('counter:incrementRnd'),
    decrement: (): Promise<number> => ipcRenderer.invoke('counter:decrement'),
    decrementRnd: (): Promise<number> => ipcRenderer.invoke('counter:decrementRnd'),
    reset: (): Promise<number> => ipcRenderer.invoke('counter:reset'),
    onChanged: (listener: (count: number) => void): (() => void) => {
      const handler = (_: IpcRendererEvent, count: number): void => listener(count)
      ipcRenderer.on('counter:changed', handler)
      return () => ipcRenderer.removeListener('counter:changed', handler)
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
