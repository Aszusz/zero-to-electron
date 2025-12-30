import { BrowserWindow, ipcMain } from 'electron'
import type { Store } from 'redux'
import type { AppAction } from './store/actions'
import { AppActions } from './store/actions'
import type { AppState } from './store/state'
import { selectCount } from './store/selectors'
import { watchSelector } from './lib/watch-selector'

type AppStore = Store<AppState, AppAction>

export function registerCounterIpc(store: AppStore): void {
  ipcMain.handle('counter:get', () => selectCount(store.getState()))
  ipcMain.handle('counter:increment', () => {
    store.dispatch(AppActions.create.increment(null))
    return selectCount(store.getState())
  })
  ipcMain.handle('counter:incrementRnd', () => {
    store.dispatch(AppActions.create.incrementRnd(null))
    return selectCount(store.getState())
  })
  ipcMain.handle('counter:decrement', () => {
    store.dispatch(AppActions.create.decrement(null))
    return selectCount(store.getState())
  })
  ipcMain.handle('counter:decrementRnd', () => {
    store.dispatch(AppActions.create.decrementRnd(null))
    return selectCount(store.getState())
  })
  ipcMain.handle('counter:reset', () => {
    store.dispatch(AppActions.create.reset(null))
    return selectCount(store.getState())
  })

  watchSelector(store, selectCount, (count) => {
    for (const window of BrowserWindow.getAllWindows()) {
      window.webContents.send('counter:changed', count)
    }
  })
}
