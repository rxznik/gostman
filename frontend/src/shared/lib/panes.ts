export interface Panes {
  collections: number
  request: number
}

export type Divider = 'collections' | 'request'

export const MIN_PANE = { collections: 180, request: 280, response: 280 } as const
export const DEFAULT_PANES: Panes = { collections: 260, request: 500 }

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

export function paneWidths(panes: Panes, total: number) {
  return { ...panes, response: total - panes.collections - panes.request }
}

export function fitPanes(panes: Panes, total: number): Panes {
  const collections = clamp(panes.collections, MIN_PANE.collections, total - MIN_PANE.request - MIN_PANE.response)
  const request = clamp(panes.request, MIN_PANE.request, total - collections - MIN_PANE.response)
  return { collections, request }
}

export function resizePane(panes: Panes, divider: Divider, delta: number, total: number): Panes {
  if (divider === 'collections') {
    const pair = panes.collections + panes.request
    const collections = clamp(panes.collections + delta, MIN_PANE.collections, pair - MIN_PANE.request)
    return { collections, request: pair - collections }
  }
  const request = clamp(panes.request + delta, MIN_PANE.request, total - panes.collections - MIN_PANE.response)
  return { collections: panes.collections, request }
}

export function keyboardDelta(key: string, shift: boolean): number {
  const step = shift ? 64 : 16
  if (key === 'ArrowLeft') return -step
  if (key === 'ArrowRight') return step
  return 0
}
