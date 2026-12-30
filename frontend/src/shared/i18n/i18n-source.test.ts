import { describe, expect, it } from 'vitest'
import { I18n, type Language } from './i18n.svelte'

describe('I18n with a language source', () => {
  it('reads the language from the source', () => {
    let current: Language = 'ru'
    const i18n = I18n.from(() => current)
    expect(i18n.t('settings.title')).toBe('Настройки')
    current = 'en'
    expect(i18n.language).toBe('en')
    expect(i18n.t('settings.title')).toBe('Settings')
  })
})
