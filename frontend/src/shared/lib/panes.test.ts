import { describe, expect, it } from 'vitest'
import { DEFAULT_PANES, MIN_PANE, fitPanes, keyboardDelta, paneWidths, resizePane } from './panes'

const total = 1200

describe('paneWidths', () => {
  it('gives the remaining space to the response pane', () => {
    expect(paneWidths({ collections: 240, request: 480 }, total)).toEqual({
      collections: 240,
      request: 480,
      response: 480,
    })
  })
})

describe('fitPanes', () => {
  it('keeps panes that already fit', () => {
    const panes = { collections: 240, request: 480 }
    expect(fitPanes(panes, total)).toEqual(panes)
  })

  it('shrinks panes to keep the response pane visible', () => {
    const widths = paneWidths(fitPanes({ collections: 400, request: 700 }, 900), 900)
    expect(widths.collections).toBeGreaterThanOrEqual(MIN_PANE.collections)
    expect(widths.request).toBeGreaterThanOrEqual(MIN_PANE.request)
    expect(widths.response).toBeGreaterThanOrEqual(MIN_PANE.response)
  })

  it('enforces minimum widths', () => {
    expect(fitPanes({ collections: 10, request: 10 }, total)).toEqual({
      collections: MIN_PANE.collections,
      request: MIN_PANE.request,
    })
  })

  it('fits the default layout into the minimum window width', () => {
    const widths = paneWidths(fitPanes(DEFAULT_PANES, 900), 900)
    expect(widths.response).toBeGreaterThanOrEqual(MIN_PANE.response)
  })
})

describe('resizePane', () => {
  const start = { collections: 240, request: 480 }

  it.each([
    ['collections', 40, { collections: 280, request: 440 }],
    ['collections', -40, { collections: 200, request: 520 }],
    ['request', 60, { collections: 240, request: 540 }],
    ['request', -60, { collections: 240, request: 420 }],
  ] as const)('moves the %s divider by %d', (divider, delta, expected) => {
    expect(resizePane(start, divider, delta, total)).toEqual(expected)
  })

  it('does not shrink the collections pane below its minimum', () => {
    expect(resizePane(start, 'collections', -1000, total)).toEqual({
      collections: MIN_PANE.collections,
      request: 720 - MIN_PANE.collections,
    })
  })

  it('does not shrink the request pane from the left', () => {
    expect(resizePane(start, 'collections', 1000, total)).toEqual({
      collections: 720 - MIN_PANE.request,
      request: MIN_PANE.request,
    })
  })

  it('does not shrink the request pane from the right', () => {
    expect(resizePane(start, 'request', -1000, total)).toEqual({ collections: 240, request: MIN_PANE.request })
  })

  it('does not shrink the response pane below its minimum', () => {
    expect(resizePane(start, 'request', 1000, total)).toEqual({
      collections: 240,
      request: total - 240 - MIN_PANE.response,
    })
  })
})

describe('keyboardDelta', () => {
  it.each([
    ['ArrowLeft', false, -16],
    ['ArrowRight', false, 16],
    ['ArrowLeft', true, -64],
    ['ArrowRight', true, 64],
    ['Enter', false, 0],
  ])('maps %s (shift=%s) to %d', (key, shift, expected) => {
    expect(keyboardDelta(key, shift)).toBe(expected)
  })
})
