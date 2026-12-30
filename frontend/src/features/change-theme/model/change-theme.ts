import type { SettingsModel } from '@/entities/settings'
import type { MessageKey } from '@/shared/i18n'
import { THEMES, isTheme, type Theme } from '@/shared/theme/theme'

export const themeOptions: { value: Theme; label: MessageKey }[] = THEMES.map((value) => ({
  value,
  label: `theme.${value}`,
}))

export async function changeTheme(settings: SettingsModel, value: string): Promise<void> {
  if (!isTheme(value)) return
  await settings.update({ theme: value })
}
