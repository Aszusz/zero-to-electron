import { applyMiddleware, legacy_createStore as createStore } from 'redux'
import { describe, expect, it, vi } from 'vitest'
import { AppActions } from '../store/actions'
import { reducer } from '../store/reducer'
import { selectQuery, selectTopItems } from '../store/selectors'
import { initialState } from '../store/state'
import { loadItemsMiddleware } from '../store/middleware/load-items'
import { filterItemsMiddleware } from '../store/middleware/filter-items'

const flushPromises = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0))

describe('Fruit search store', () => {
  it('app shows first 10 items on start', async () => {
    // Given I just opened the app
    const items = [
      'Apple',
      'Banana',
      'Orange',
      'Mango',
      'Strawberry',
      'Blueberry',
      'Pineapple',
      'Watermelon',
      'Grapes',
      'Cherry',
      'Kiwi',
      'Papaya'
    ]
    const effects = {
      loadItems: vi.fn(async () => items),
      delay: vi.fn(async () => undefined),
      filterWithFzf: vi.fn(async (list: string[], query: string) => {
        void query
        return list
      })
    }
    const store = createStore(
      reducer,
      initialState,
      applyMiddleware(loadItemsMiddleware(effects), filterItemsMiddleware(effects))
    )

    // When the app finishes starting
    store.dispatch(AppActions.create['app/started'](null))
    await flushPromises()

    // Then the first 10 items show up
    expect(selectTopItems(store.getState())).toEqual(items.slice(0, 10))
  })

  it('typing updates query immediately', async () => {
    // Given I already have items loaded
    const items = ['Apple', 'Banana', 'Apricot', 'Grapes']
    const filterWithFzf = vi.fn(async (list: string[], query: string) =>
      list.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    )
    const effects = {
      loadItems: vi.fn(async () => items),
      delay: vi.fn(async () => undefined),
      filterWithFzf
    }
    const store = createStore(
      reducer,
      initialState,
      applyMiddleware(loadItemsMiddleware(effects), filterItemsMiddleware(effects))
    )
    store.dispatch(AppActions.create['fs/items-loaded'](items))

    // When I type "ap" in the search box
    store.dispatch(AppActions.create['ui/change-query']('ap'))

    // Then the query updates right away
    expect(selectQuery(store.getState())).toBe('ap')

    // And after filtering completes, I see matching fruits
    await flushPromises()
    expect(selectTopItems(store.getState())).toEqual(['Apple', 'Apricot', 'Grapes'])
  })

  it('filtering does not block another search', async () => {
    // Given I already have items loaded
    const items = ['Apple', 'Banana', 'Apricot', 'Grapes']
    let resolveDelay!: () => void
    const delayPromise = new Promise<void>((resolve) => {
      resolveDelay = resolve
    })
    const effects = {
      loadItems: vi.fn(async () => items),
      delay: vi.fn(() => delayPromise),
      filterWithFzf: vi.fn(async (list: string[], query: string) =>
        list.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
      )
    }
    const store = createStore(
      reducer,
      initialState,
      applyMiddleware(loadItemsMiddleware(effects), filterItemsMiddleware(effects))
    )
    store.dispatch(AppActions.create['fs/items-loaded'](items))

    // When I type "ap" in the search box
    store.dispatch(AppActions.create['ui/change-query']('ap'))

    // And I immediately type "ban"
    store.dispatch(AppActions.create['ui/change-query']('ban'))

    // Then the query updates without waiting
    expect(selectQuery(store.getState())).toBe('ban')

    // And when the async filter finishes
    resolveDelay()
    await delayPromise
    await flushPromises()

    // Then I see the latest results
    expect(selectTopItems(store.getState())).toEqual(['Banana'])
  })
})
