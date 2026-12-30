import { describe, expect, it, vi } from 'vitest'
import { SettingsModel } from '@/entities/settings'
import type { SettingsDto } from '@/shared/api'
import { changeTheme, themeOptions } from './change-theme'

function setup() {
  const save = vi.fn(async (s: SettingsDto) => s)
  const settings = new SettingsModel({ load: async () => ({ language: 'en', theme: 'dark' }), save })
  return { settings, save }
}

describe('changeTheme', () => {
  it('offers every theme', () => {
    expect(themeOptions).toEqual([
      { value: 'dark', label: 'theme.dark' },
      { value: 'light', label: 'theme.light' },
      { value: 'dracula', label: 'theme.dracula' },
      { value: 'ayu-dark', label: 'theme.ayu-dark' },
      { value: 'gruvbox-dark', label: 'theme.gruvbox-dark' },
    ])
  })

  it.each(['light', 'dracula', 'ayu-dark', 'gruvbox-dark'] as const)('saves %s', async (theme) => {
    const { settings, save } = setup()
    await settings.load()
    await changeTheme(settings, theme)
    expect(settings.theme).toBe(theme)
    expect(save).toHaveBeenCalledWith({ language: 'en', theme })
  })

  it('ignores an unknown theme', async () => {
    const { settings, save } = setup()
    await changeTheme(settings, 'neon')
    expect(settings.theme).toBe('dark')
    expect(save).not.toHaveBeenCalled()
  })
})
