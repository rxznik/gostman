import type { SettingsModel } from '@/entities/settings'
import { LANGUAGES, isLanguage, type Language, type MessageKey } from '@/shared/i18n'

export const languageOptions: { value: Language; label: MessageKey }[] = LANGUAGES.map((value) => ({
  value,
  label: `language.${value}`,
}))

export async function changeLanguage(settings: SettingsModel, value: string): Promise<void> {
  if (!isLanguage(value)) return
  await settings.update({ language: value })
}
