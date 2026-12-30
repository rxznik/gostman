import { mount } from 'svelte'
import { SettingsModel, setSettings } from '@/entities/settings'
import { settingsApi } from '@/shared/api'
import { I18n, setI18n } from '@/shared/i18n'
import App from './App.svelte'
import { applyAppearance, startAppearance } from './model/appearance'
import './styles/themes.css'
import './styles/global.css'

const root = document.documentElement
const settings: SettingsModel = new SettingsModel(settingsApi, (current) => applyAppearance(current, i18n, root))
const i18n = I18n.from(() => settings.language)

await startAppearance(settings, i18n, root)

const Root: typeof App = (...args) => {
  setSettings(settings)
  setI18n(i18n)
  return App(...args)
}

mount(Root, { target: document.getElementById('app')! })
