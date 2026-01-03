import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { AppActions } from '../actions'
import { AppMiddleware } from '..'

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

type SideEffects = {
  loadItems: () => Promise<string[]>
}

export const loadItemsMiddleware =
  (effects: SideEffects = { loadItems }): AppMiddleware =>
  (store) =>
  (next) =>
  (action) => {
    const result = next(action)

    if (AppActions.is['app/started'](action)) {
      void effects.loadItems().then((items) => {
        store.dispatch(AppActions.create['fs/items-loaded'](items))
      })
    }

    return result
  }
