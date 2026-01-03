import { Middleware } from 'redux'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { AppActions } from '../actions'
import { filterItems } from '../items'

const resolveItemsPath = (): string => {
  const resourcesPath = (process as NodeJS.Process & { resourcesPath?: string }).resourcesPath
  const basePath =
    process.env.NODE_ENV === 'development' || !resourcesPath ? process.cwd() : resourcesPath
  return path.join(basePath, 'resources', 'fruits.txt')
}

const loadItems = async (): Promise<string[]> => {
  const filePath = resolveItemsPath()
  const contents = await readFile(filePath, 'utf8')
  return contents
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

type SideEffects = {
  loadItems: () => Promise<string[]>
  delay: (ms: number) => Promise<void>
}

export const itemsMiddleware =
  (effects: SideEffects = { loadItems, delay }): Middleware =>
  (store) => {
    let filterToken = 0

    return (next) => (action) => {
      const result = next(action)

      if (AppActions.is['app/started'](action)) {
        void effects.loadItems().then((items) => {
          store.dispatch(AppActions.create['fs/items-loaded'](items))
        })
      }

      if (AppActions.is['ui/change-query'](action)) {
        const token = (filterToken += 1)
        const query = action.payload
        const { allItems } = store.getState()
        void effects.delay(200).then(() => {
          if (token !== filterToken) {
            return
          }

          const filteredItems = filterItems(allItems, query)
          store.dispatch(AppActions.create['proc/items-filtered'](filteredItems))
        })
      }

      return result
    }
  }
