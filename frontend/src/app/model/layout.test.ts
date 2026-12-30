import { describe, expect, it } from 'vitest'
import { DEFAULT_PANES, MIN_PANE } from '@/shared/lib/panes'
import { LayoutModel } from './layout.svelte'

describe('LayoutModel', () => {
  it('starts with the default panes', () => {
    const layout = new LayoutModel(1280)
    expect(layout.widths).toEqual({ ...DEFAULT_PANES, response: 1280 - DEFAULT_PANES.collections - DEFAULT_PANES.request })
  })

  it('drags a divider from its starting position', () => {
    const layout = new LayoutModel(1280)
    layout.startDrag('collections', 300)
    expect(layout.dragging).toBe('collections')
    layout.drag(320)
    layout.drag(340)
    expect(layout.widths.collections).toBe(DEFAULT_PANES.collections + 40)
    layout.endDrag()
    expect(layout.dragging).toBeNull()
    layout.drag(500)
    expect(layout.widths.collections).toBe(DEFAULT_PANES.collections + 40)
  })

  it('moves a divider with the keyboard', () => {
    const layout = new LayoutModel(1280)
    expect(layout.nudge('request', 'ArrowRight', false)).toBe(true)
    expect(layout.widths.request).toBe(DEFAULT_PANES.request + 16)
    expect(layout.nudge('request', 'Tab', false)).toBe(false)
    expect(layout.widths.request).toBe(DEFAULT_PANES.request + 16)
  })

  it('fits panes when the window shrinks and restores them when it grows', () => {
    const layout = new LayoutModel(1280)
    layout.nudge('request', 'ArrowRight', true)
    const before = layout.widths
    layout.setTotal(900)
    expect(layout.widths.response).toBeGreaterThanOrEqual(MIN_PANE.response)
    layout.setTotal(1280)
    expect(layout.widths).toEqual(before)
  })

  it('resizes from the fitted widths in a narrow window', () => {
    const layout = new LayoutModel(900)
    const fitted = layout.widths.request
    layout.nudge('request', 'ArrowLeft', false)
    expect(layout.widths.request).toBe(fitted - 16)
  })

  it('ignores an empty container width', () => {
    const layout = new LayoutModel(1280)
    layout.setTotal(0)
    expect(layout.total).toBe(1280)
  })
})
