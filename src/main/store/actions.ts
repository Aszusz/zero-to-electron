import { ofType, union } from '../lib/strict-union'

export const AppActions = union('type', 'payload', {
  ['app/started']: ofType<null>(),
  ['fs/items-loaded']: ofType<string[]>(),
  ['ui/change-query']: ofType<string>(),
  ['fzf/items-filtered']: ofType<{ items: string[]; generation: number }>()
} as const)

export type AppAction = typeof AppActions.Union
