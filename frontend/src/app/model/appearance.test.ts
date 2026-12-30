import { describe, expect, it } from 'vitest'
import { SettingsModel } from '@/entities/settings'
import type { SettingsDto } from '@/shared/api'
import { I18n } from '@/shared/i18n'
import { applyAppearance, startAppearance } from './appearance'

function root() {
  return { dataset: {} as Record<string, string | undefined>, lang: '' }
}

describe('appearance', () => {
  it('applies language and theme', () => {
    const i18n = new I18n()
    const el = root()
    applyAppearance({ language: 'en', theme: 'dracula' }, i18n, el)
    expect(i18n.language).toBe('en')
    expect(el.lang).toBe('en')
    expect(el.dataset.theme).toBe('dracula')
  })

  it('loads saved settings before applying them', async () => {
    const settings = new SettingsModel({
      load: async () => ({ language: 'en', theme: 'gruvbox-dark' }),
      save: async (s: SettingsDto) => s,
    })
    const i18n = new I18n()
    const el = root()
    await startAppearance(settings, i18n, el)
    expect(i18n.language).toBe('en')
    expect(el.dataset.theme).toBe('gruvbox-dark')
  })
})
