import { AppMiddleware } from '..'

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

const summarizeStrictData = (data: unknown): unknown => {
  if (Array.isArray(data)) {
    return { length: data.length }
  }
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>
    const summarized: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(record)) {
      summarized[key] = summarizeStrictData(value)
    }
    return summarized
  }
  return data
}

export const loggingMiddleware: AppMiddleware = () => (next) => (action) => {
  const timestamp = format(new Date())
  const payload = (action as { payload?: unknown }).payload
  const safeAction =
    typeof action === 'object' && action !== null
      ? { ...(action as Record<string, unknown>), payload: summarizeStrictData(payload) }
      : action
  console.log(`[${timestamp}] action:`, safeAction)
  return next(action)
}
