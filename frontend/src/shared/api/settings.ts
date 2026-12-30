import { SettingsService } from './bindings/github.com/rxznik/gostman/internal/delivery/wails'

export interface SettingsDto {
  language: string
  theme: string
}

export interface SettingsApi {
  load(): Promise<SettingsDto>
  save(settings: SettingsDto): Promise<SettingsDto>
}

interface SettingsBinding {
  Get(): PromiseLike<SettingsDto>
  Update(settings: SettingsDto): PromiseLike<SettingsDto>
}

function plain({ language, theme }: SettingsDto): SettingsDto {
  return { language, theme }
}

export function createSettingsApi(binding: SettingsBinding): SettingsApi {
  return {
    load: async () => plain(await binding.Get()),
    save: async (settings) => plain(await binding.Update(plain(settings))),
  }
}

export const settingsApi = createSettingsApi(SettingsService)
