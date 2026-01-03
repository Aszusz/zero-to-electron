import { Middleware } from 'redux'
import { spawn } from 'node:child_process'
import { AppActions } from '../actions'
import { AppState } from '../state'

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const filterWithFzf = (items: string[], query: string): Promise<string[]> =>
  new Promise((resolve, reject) => {
    const child = spawn('fzf', ['--filter', query], {
      stdio: ['pipe', 'pipe', 'pipe']
    })
    let output = ''
    let error = ''

    child.stdout.on('data', (chunk) => {
      output += chunk.toString()
    })
    child.stderr.on('data', (chunk) => {
      error += chunk.toString()
    })
    child.on('error', (err) => {
      reject(err)
    })
    child.on('close', (code) => {
      if (code !== 0 && code !== 1) {
        reject(new Error(error.trim() || `fzf exited with code ${code}`))
        return
      }

      const filteredItems = output
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
      resolve(filteredItems)
    })

    child.stdin.write(items.join('\n'))
    child.stdin.end()
  })

type SideEffects = {
  delay: (ms: number) => Promise<void>
  filterWithFzf: (items: string[], query: string) => Promise<string[]>
}

export const filterItemsMiddleware =
  (effects: SideEffects = { delay, filterWithFzf }): Middleware =>
  (store) => {
    let filterToken = 0

    return (next) => (action) => {
      const result = next(action)

      if (AppActions.is['ui/change-query'](action) || AppActions.is['fs/items-loaded'](action)) {
        const token = (filterToken += 1)
        const { allItems, query } = store.getState() as AppState
        void effects
          .delay(200)
          .then(async () => {
            if (token !== filterToken) {
              return
            }

            const filteredItems = await effects.filterWithFzf(allItems, query)
            store.dispatch(AppActions.create['proc/items-filtered'](filteredItems))
          })
          .catch((error: unknown) => {
            console.error('Filtering failed', error)
          })
      }

      return result
    }
  }
