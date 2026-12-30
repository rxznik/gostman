import { createContext } from 'svelte'
import { en, ru, type MessageKey, type Messages } from './messages'

export const LANGUAGES = ['ru', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

const dictionaries: Record<Language, Messages> = { ru, en }

export function isLanguage(value: string): value is Language {
  return (LANGUAGES as readonly string[]).includes(value)
}

export function translate(language: Language, key: MessageKey): string {
  return dictionaries[language][key]
}

export class I18n {
  #language = $state<Language>('ru')
  #source: (() => Language) | null = null

  constructor(language: Language = 'ru') {
    this.#language = language
  }

  static from(source: () => Language): I18n {
    const i18n = new I18n()
    i18n.#source = source
    return i18n
  }

  get language(): Language {
    return this.#source ? this.#source() : this.#language
  }

  setLanguage(language: Language): void {
    this.#language = language
  }

  t = (key: MessageKey): string => translate(this.language, key)
}

export const [getI18n, setI18n] = createContext<I18n>()
