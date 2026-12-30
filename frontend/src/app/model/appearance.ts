import type { Settings, SettingsModel } from '@/entities/settings'
import type { I18n } from '@/shared/i18n'
import { applyTheme } from '@/shared/theme/theme'

interface AppearanceRoot {
  dataset: Record<string, string | undefined>
  lang: string
}

export function applyAppearance(settings: Settings, i18n: I18n, root: AppearanceRoot): void {
  i18n.setLanguage(settings.language)
  root.lang = settings.language
  applyTheme(root, settings.theme)
}

export async function startAppearance(settings: SettingsModel, i18n: I18n, root: AppearanceRoot): Promise<void> {
  await settings.load()
  applyAppearance(settings.current, i18n, root)
}
