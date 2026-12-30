import type { SettingsError } from '@/entities/settings'
import type { MessageKey } from '@/shared/i18n'

export class SettingsDialogState {
  open = $state(false)

  show(): void {
    this.open = true
  }

  hide(): void {
    this.open = false
  }
}

export function settingsErrorKey(error: SettingsError | null): MessageKey | null {
  if (error === 'load') return 'settings.loadError'
  if (error === 'save') return 'settings.saveError'
  return null
}
