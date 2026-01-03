import { BrowserWindow, ipcMain } from 'electron'
import type { Store } from 'redux'
import type { AppAction } from './store/actions'
import { AppActions } from './store/actions'
import type { AppState } from './store/state'
import { selectFilteredItems, selectQuery, selectTopItems } from './store/selectors'
import { watchSelector } from './lib/watch-selector'

type AppStore = Store<AppState, AppAction>

export function registerItemsIpc(store: AppStore): void {
  ipcMain.handle('query:get', () => selectQuery(store.getState()))

  ipcMain.handle('query:set', (_, query: string) => {
    store.dispatch(AppActions.create['ui/change-query'](query))
    return selectQuery(store.getState())
  })
  ipcMain.handle('items:getTop', () => selectTopItems(store.getState()))

  watchSelector(store, selectFilteredItems, () => {
    const topItems = selectTopItems(store.getState())
    for (const window of BrowserWindow.getAllWindows()) {
      window.webContents.send('items:changed', topItems)
    }
  })

  watchSelector(store, selectQuery, (query) => {
    for (const window of BrowserWindow.getAllWindows()) {
      window.webContents.send('query:changed', query)
    }
  })
}
