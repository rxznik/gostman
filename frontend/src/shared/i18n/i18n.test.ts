import { describe, expect, it } from 'vitest'
import { I18n, LANGUAGES, isLanguage, translate } from './i18n.svelte'
import { en, ru, type MessageKey } from './messages'

describe('languages', () => {
  it('supports Russian and English', () => {
    expect(LANGUAGES).toEqual(['ru', 'en'])
  })

  it.each([
    ['ru', true],
    ['en', true],
    ['de', false],
    ['', false],
  ])('isLanguage(%j) is %s', (value, expected) => {
    expect(isLanguage(value)).toBe(expected)
  })
})

describe('translate', () => {
  it.each([
    ['ru', 'settings.title', 'Настройки'],
    ['en', 'settings.title', 'Settings'],
  ] as const)('translates %s %s', (language, key, expected) => {
    expect(translate(language, key)).toBe(expected)
  })

  it('has the same non-empty keys in both dictionaries', () => {
    const keys = Object.keys(ru) as MessageKey[]
    expect(Object.keys(en).sort()).toEqual([...keys].sort())
    for (const key of keys) {
      expect(ru[key].trim()).not.toBe('')
      expect(en[key].trim()).not.toBe('')
    }
  })
})

describe('I18n', () => {
  it('starts in Russian by default', () => {
    const i18n = new I18n()
    expect(i18n.language).toBe('ru')
    expect(i18n.t('settings.title')).toBe('Настройки')
  })

  it('switches the language', () => {
    const i18n = new I18n('ru')
    i18n.setLanguage('en')
    expect(i18n.language).toBe('en')
    expect(i18n.t('settings.title')).toBe('Settings')
  })
})
