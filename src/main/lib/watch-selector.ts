import { Store, UnknownAction } from 'redux'

export const watchSelector = <S, A extends UnknownAction, T>(
  store: Store<S, A>,
  selector: (state: S) => T,
  callback: (value: T) => void,
  equalityFn: (a: T, b: T) => boolean = Object.is
): (() => void) => {
  let currentValue = selector(store.getState())

  return store.subscribe(() => {
    const nextValue = selector(store.getState())
    if (!equalityFn(nextValue, currentValue)) {
      currentValue = nextValue
      callback(nextValue)
    }
  })
}
