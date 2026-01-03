import { spawn } from 'node:child_process'
import { AppActions } from '../actions'
import { AppMiddleware } from '..'

const DEBOUNCE_MS = 200

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const filterWithFzf = (items: string[], query: string, signal?: AbortSignal): Promise<string[]> =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new Error('Filtering aborted'))
      return
    }
    const child = spawn('fzf', ['--filter', query], {
      stdio: ['pipe', 'pipe', 'pipe']
    })
    let output = ''
    let error = ''
    let settled = false

    const onAbort = (): void => {
      if (settled) {
        return
      }
      settled = true
      child.kill()
      reject(new Error('Filtering aborted'))
    }

    signal?.addEventListener('abort', onAbort, { once: true })

    const writeInput = async (): Promise<void> => {
      if (signal?.aborted) {
        onAbort()
        return
      }
      const data = items.join('\n')
      if (!child.stdin.write(data)) {
        await new Promise<void>((resolveDrain, rejectDrain) => {
          const onDrain = (): void => {
            cleanup()
            resolveDrain()
          }
          const onError = (err: Error): void => {
            cleanup()
            rejectDrain(err)
          }
          const onAbortWait = (): void => {
            cleanup()
            rejectDrain(new Error('Filtering aborted'))
          }
          const cleanup = (): void => {
            child.stdin.off('drain', onDrain)
            child.stdin.off('error', onError)
            signal?.removeEventListener('abort', onAbortWait)
          }
          child.stdin.once('drain', onDrain)
          child.stdin.once('error', onError)
          signal?.addEventListener('abort', onAbortWait, { once: true })
        })
      }
      child.stdin.end()
    }

    child.stdout.on('data', (chunk) => {
      output += chunk.toString()
    })
    child.stderr.on('data', (chunk) => {
      error += chunk.toString()
    })
    child.on('error', (err) => {
      if (settled) {
        return
      }
      settled = true
      signal?.removeEventListener('abort', onAbort)
      if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
        reject(new Error('fzf is not installed or not in PATH'))
        return
      }
      reject(err)
    })
    child.on('close', (code) => {
      if (settled) {
        return
      }
      settled = true
      signal?.removeEventListener('abort', onAbort)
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

    void writeInput().catch((err: unknown) => {
      if (err instanceof Error && err.message === 'Filtering aborted') {
        onAbort()
        return
      }
      if (settled) {
        return
      }
      settled = true
      signal?.removeEventListener('abort', onAbort)
      child.kill()
      reject(err)
    })
  })

type SideEffects = {
  debounce: (ms: number) => Promise<void>
  filterWithFzf: (items: string[], query: string, signal?: AbortSignal) => Promise<string[]>
}

export const filterItemsMiddleware =
  (effects: SideEffects = { debounce: delay, filterWithFzf }): AppMiddleware =>
  (store) => {
    let filterToken = 0
    let activeController: AbortController | null = null

    return (next) => (action) => {
      const result = next(action)

      if (AppActions.is['ui/change-query'](action) || AppActions.is['fs/items-loaded'](action)) {
        activeController?.abort()
        const token = (filterToken += 1)
        const { allItems, query, queryGeneration } = store.getState()
        if (!query.trim()) {
          store.dispatch(
            AppActions.create['fzf/items-filtered']({
              items: allItems,
              generation: queryGeneration
            })
          )
          return result
        }
        let controller: AbortController | null = null
        void effects
          .debounce(DEBOUNCE_MS)
          .then(async () => {
            if (token !== filterToken) {
              return
            }

            controller = new AbortController()
            activeController = controller
            const filteredItems = await effects.filterWithFzf(allItems, query, controller.signal)
            const { queryGeneration: currentGeneration } = store.getState()
            if (currentGeneration !== queryGeneration) {
              return
            }
            store.dispatch(
              AppActions.create['fzf/items-filtered']({
                items: filteredItems,
                generation: queryGeneration
              })
            )
          })
          .catch((error: unknown) => {
            if (error instanceof Error && error.message === 'Filtering aborted') {
              return
            }
            console.error('Filtering failed', error)
          })
          .finally(() => {
            if (controller && activeController === controller) {
              activeController = null
            }
          })
      }

      return result
    }
  }
