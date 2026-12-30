import { createContext } from 'svelte'
import type { SettingsApi, SettingsDto } from '@/shared/api'
import { isLanguage, type Language } from '@/shared/i18n'
import { isTheme, type Theme } from '@/shared/theme/theme'

export interface Settings {
  language: Language
  theme: Theme
}

export type SettingsError = 'load' | 'save'

export const DEFAULT_SETTINGS: Readonly<Settings> = { language: 'ru', theme: 'dark' }

function fromDto(dto: SettingsDto): Settings {
  return {
    language: isLanguage(dto.language) ? dto.language : DEFAULT_SETTINGS.language,
    theme: isTheme(dto.theme) ? dto.theme : DEFAULT_SETTINGS.theme,
  }
}

export class SettingsModel {
  #api: SettingsApi
  #current = $state.raw<Settings>({ ...DEFAULT_SETTINGS })
  #error = $state<SettingsError | null>(null)
  #saved: Settings = { ...DEFAULT_SETTINGS }
  #queue: Promise<void> = Promise.resolve()
  #revision = 0

  #onChange: (settings: Settings) => void

  constructor(api: SettingsApi, onChange: (settings: Settings) => void = () => {}) {
    this.#api = api
    this.#onChange = onChange
  }

  #set(settings: Settings): void {
    this.#current = settings
    this.#onChange(settings)
  }

  get current(): Settings {
    return this.#current
  }

  get language(): Language {
    return this.#current.language
  }

  get theme(): Theme {
    return this.#current.theme
  }

  get error(): SettingsError | null {
    return this.#error
  }

  async load(): Promise<void> {
    try {
      this.#saved = fromDto(await this.#api.load())
      this.#error = null
    } catch {
      this.#saved = { ...DEFAULT_SETTINGS }
      this.#error = 'load'
    }
    this.#set(this.#saved)
  }

  update(patch: Partial<Settings>): Promise<void> {
    const next = { ...this.#current, ...patch }
    if (next.language === this.#current.language && next.theme === this.#current.theme) {
      return this.#queue
    }
    this.#set(next)
    const revision = ++this.#revision
    this.#queue = this.#queue.then(() => this.#persist(next, revision))
    return this.#queue
  }

  async #persist(next: Settings, revision: number): Promise<void> {
    try {
      this.#saved = fromDto(await this.#api.save(next))
      if (revision === this.#revision) this.#error = null
    } catch {
      if (revision === this.#revision) {
        this.#set(this.#saved)
        this.#error = 'save'
      }
    }
  }
}

export const [getSettings, setSettings] = createContext<SettingsModel>()
