import { applyMiddleware, legacy_createStore as createStore } from 'redux'
import { describe, expect, it, vi } from 'vitest'
import { AppActions } from '../store/actions'
import { reducer } from '../store/reducer'
import { selectCount } from '../store/selectors'
import { initialState } from '../store/state'
import { randomDelayMiddleware } from '../store/middleware/randomDelay.middleware'

const resolveImmediatly = (): Promise<void> => Promise.resolve()

describe('Counter store', () => {
  it('plus increases count by 1', () => {
    // Given I just opened the app
    const store = createStore(reducer, initialState, applyMiddleware(randomDelayMiddleware()))

    // When I tap the plus button
    store.dispatch(AppActions.create.increment(null))

    // Then the count on screen goes up by 1
    expect(selectCount(store.getState())).toBe(1)
  })

  it('minus decreases count by 1', () => {
    // Given I already see 1 on screen
    const store = createStore(reducer, initialState, applyMiddleware(randomDelayMiddleware()))
    store.dispatch(AppActions.create.increment(null))

    // When I tap the minus button
    store.dispatch(AppActions.create.decrement(null))

    // Then the count on screen goes down by 1
    expect(selectCount(store.getState())).toBe(0)
  })

  it('reset returns count to 0', () => {
    // Given I have built up a count on screen
    const store = createStore(reducer, initialState, applyMiddleware(randomDelayMiddleware()))
    store.dispatch(AppActions.create.increment(null))
    store.dispatch(AppActions.create.increment(null))

    // When I choose Reset
    store.dispatch(AppActions.create.reset(null))

    // Then the count on screen returns to 0
    expect(selectCount(store.getState())).toBe(0)
  })

  it('surprise boost increases count by random amount', async () => {
    // Given I am on the counter screen
    const effects = {
      random: vi.fn(() => 7),
      delay: vi.fn(() => resolveImmediatly())
    }
    const store = createStore(
      reducer,
      initialState,
      applyMiddleware(randomDelayMiddleware(effects))
    )

    // When I ask for a random boost
    store.dispatch(AppActions.create.incrementRnd(null))

    expect(effects.random).toHaveBeenCalledWith(5, 10)
    expect(effects.delay).toHaveBeenCalledWith(7 * 200)

    // And I wait for the random delay
    await resolveImmediatly()

    // Then the count on screen increases by that amount
    expect(selectCount(store.getState())).toBe(7)
  })

  it('random boost does not block other taps', async () => {
    // Given I just opened the app
    let resolveDelay!: () => void
    const delayPromise = new Promise<void>((resolve) => {
      resolveDelay = resolve
    })
    const effects = {
      random: vi.fn(() => 7),
      delay: vi.fn(() => delayPromise)
    }
    const store = createStore(
      reducer,
      initialState,
      applyMiddleware(randomDelayMiddleware(effects))
    )

    // When I ask for a random boost
    store.dispatch(AppActions.create.incrementRnd(null))

    // And I immediately tap the plus button
    store.dispatch(AppActions.create.increment(null))

    // Then the count on screen changes right away
    expect(selectCount(store.getState())).toBe(1)

    // And when I wait for the random delay
    resolveDelay()
    await delayPromise

    // Then the count on screen increases by that amount
    expect(selectCount(store.getState())).toBe(8)
  })

  it('surprise drop decreases count by random amount', async () => {
    // Given I have built up a count on screen
    const effects = {
      random: vi.fn(() => 7),
      delay: vi.fn(() => resolveImmediatly())
    }
    const store = createStore(
      reducer,
      initialState,
      applyMiddleware(randomDelayMiddleware(effects))
    )
    for (let i = 0; i < 7; i += 1) {
      store.dispatch(AppActions.create.increment(null))
    }

    // When I ask for a random drop
    store.dispatch(AppActions.create.decrementRnd(null))

    expect(effects.random).toHaveBeenCalledWith(5, 10)
    expect(effects.delay).toHaveBeenCalledWith(7 * 200)

    // And I wait for the random delay
    await resolveImmediatly()

    // Then the count on screen decreases by that amount
    expect(selectCount(store.getState())).toBe(0)
  })
})
