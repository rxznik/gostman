import { describe, expect, it } from 'vitest'
import { SettingsDialogState, settingsErrorKey } from './dialog.svelte'

describe('SettingsDialogState', () => {
  it('is closed at start', () => {
    expect(new SettingsDialogState().open).toBe(false)
  })

  it('opens and closes', () => {
    const dialog = new SettingsDialogState()
    dialog.show()
    expect(dialog.open).toBe(true)
    dialog.hide()
    expect(dialog.open).toBe(false)
  })
})

describe('settingsErrorKey', () => {
  it.each([
    [null, null],
    ['load', 'settings.loadError'],
    ['save', 'settings.saveError'],
  ] as const)('maps %s to %s', (error, key) => {
    expect(settingsErrorKey(error)).toBe(key)
  })
})
