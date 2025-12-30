import { Store, UnknownAction } from 'redux'

export const watchSelector = <S, A extends UnknownAction, T>(
  store: Store<S, A>,
  selector: (state: S) => T,
  callback: (value: T) => void
): (() => void) => {
  let currentValue = selector(store.getState())

  return store.subscribe(() => {
    const nextValue = selector(store.getState())
    if (nextValue !== currentValue) {
      currentValue = nextValue
      callback(nextValue)
    }
  })
}
