import { Middleware } from 'redux'
import { AppActions } from '../actions'

export const random = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min

export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))

export const asyncCounterMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action)

  if (AppActions.is.incrementRnd(action)) {
    const amount = random(5, 10)
    void delay(amount * 200).then(() => {
      store.dispatch(AppActions.create.incrementRndReady(amount))
    })
  }

  if (AppActions.is.decrementRnd(action)) {
    const amount = random(5, 10)
    void delay(amount * 200).then(() => {
      store.dispatch(AppActions.create.decrementRndReady(amount))
    })
  }

  return result
}
