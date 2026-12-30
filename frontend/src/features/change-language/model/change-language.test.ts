import { describe, expect, it, vi } from 'vitest'
import { SettingsModel } from '@/entities/settings'
import type { SettingsDto } from '@/shared/api'
import { changeLanguage, languageOptions } from './change-language'

function setup() {
  const save = vi.fn(async (s: SettingsDto) => s)
  const settings = new SettingsModel({ load: async () => ({ language: 'ru', theme: 'light' }), save })
  return { settings, save }
}

describe('changeLanguage', () => {
  it('offers both languages', () => {
    expect(languageOptions).toEqual([
      { value: 'ru', label: 'language.ru' },
      { value: 'en', label: 'language.en' },
    ])
  })

  it('saves the chosen language', async () => {
    const { settings, save } = setup()
    await settings.load()
    await changeLanguage(settings, 'en')
    expect(settings.language).toBe('en')
    expect(save).toHaveBeenCalledWith({ language: 'en', theme: 'light' })
  })

  it('ignores an unknown language', async () => {
    const { settings, save } = setup()
    await changeLanguage(settings, 'de')
    expect(settings.language).toBe('ru')
    expect(save).not.toHaveBeenCalled()
  })
})
