export const ru = {
  'app.name': 'gostman',
  'app.workspace': 'Рабочее пространство',

  'collections.title': 'Коллекции',
  'collections.emptyTitle': 'Коллекций пока нет',
  'collections.emptyHint': 'Здесь появятся коллекции, папки и сохранённые запросы.',

  'request.title': 'Запрос',
  'request.emptyTitle': 'Запрос не выбран',
  'request.emptyHint': 'Здесь будет редактор запроса.',

  'response.title': 'Ответ',
  'response.emptyTitle': 'Ответа пока нет',
  'response.emptyHint': 'Здесь появится ответ на отправленный запрос.',

  'layout.resizeCollections': 'Изменить ширину панели коллекций',
  'layout.resizeResponse': 'Изменить ширину панели ответа',

  'settings.title': 'Настройки',
  'settings.open': 'Открыть настройки',
  'settings.close': 'Закрыть',
  'settings.language': 'Язык',
  'settings.theme': 'Тема',
  'settings.loadError': 'Не удалось загрузить настройки. Используются значения по умолчанию.',
  'settings.saveError': 'Не удалось сохранить настройки.',

  'language.ru': 'Русский',
  'language.en': 'English',

  'theme.dark': 'Тёмная',
  'theme.light': 'Светлая',
  'theme.dracula': 'Dracula',
  'theme.ayu-dark': 'Ayu Dark',
  'theme.gruvbox-dark': 'Gruvbox Dark',
} as const

export type MessageKey = keyof typeof ru
export type Messages = Record<MessageKey, string>

export const en: Messages = {
  'app.name': 'gostman',
  'app.workspace': 'Workspace',

  'collections.title': 'Collections',
  'collections.emptyTitle': 'No collections yet',
  'collections.emptyHint': 'Collections, folders and saved requests will appear here.',

  'request.title': 'Request',
  'request.emptyTitle': 'No request selected',
  'request.emptyHint': 'The request editor will be here.',

  'response.title': 'Response',
  'response.emptyTitle': 'No response yet',
  'response.emptyHint': 'The response to a sent request will appear here.',

  'layout.resizeCollections': 'Resize the collections panel',
  'layout.resizeResponse': 'Resize the response panel',

  'settings.title': 'Settings',
  'settings.open': 'Open settings',
  'settings.close': 'Close',
  'settings.language': 'Language',
  'settings.theme': 'Theme',
  'settings.loadError': 'Could not load settings. Default values are used.',
  'settings.saveError': 'Could not save settings.',

  'language.ru': 'Русский',
  'language.en': 'English',

  'theme.dark': 'Dark',
  'theme.light': 'Light',
  'theme.dracula': 'Dracula',
  'theme.ayu-dark': 'Ayu Dark',
  'theme.gruvbox-dark': 'Gruvbox Dark',
}
