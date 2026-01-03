import { Middleware } from 'redux'

const format = (d: Date): string => {
  const timestamp =
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0') +
    ' ' +
    String(d.getHours()).padStart(2, '0') +
    ':' +
    String(d.getMinutes()).padStart(2, '0') +
    ':' +
    String(d.getSeconds()).padStart(2, '0') +
    '.' +
    String(d.getMilliseconds()).padStart(3, '0')
  return timestamp
}

export const loggingMiddleware: Middleware = () => (next) => (action) => {
  const timestamp = format(new Date())
  const payload = (action as { payload?: unknown }).payload
  const safeAction =
    Array.isArray(payload) && typeof action === 'object' && action !== null
      ? { ...(action as Record<string, unknown>), payload: { length: payload.length } }
      : action
  console.log(`[${timestamp}] action:`, safeAction)
  return next(action)
}
