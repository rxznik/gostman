import { describe, expect, it } from 'vitest'
import { THEMES, applyTheme, isTheme } from './theme'

describe('themes', () => {
  it('lists the supported themes', () => {
    expect(THEMES).toEqual(['dark', 'light', 'dracula', 'ayu-dark', 'gruvbox-dark'])
  })

  it.each([
    ['dark', true],
    ['light', true],
    ['dracula', true],
    ['ayu-dark', true],
    ['gruvbox-dark', true],
    ['ayu', false],
    ['', false],
  ])('isTheme(%j) is %s', (value, expected) => {
    expect(isTheme(value)).toBe(expected)
  })

  it.each(['dark', 'light', 'dracula', 'ayu-dark', 'gruvbox-dark'] as const)(
    'applies %s to the root element',
    (theme) => {
      const root = { dataset: {} as Record<string, string | undefined> }
      applyTheme(root, theme)
      expect(root.dataset.theme).toBe(theme)
    },
  )
})
