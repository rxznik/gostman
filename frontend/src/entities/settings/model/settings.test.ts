import { describe, expect, it, vi } from 'vitest'
import type { SettingsApi, SettingsDto } from '@/shared/api'
import { DEFAULT_SETTINGS, SettingsModel } from './settings.svelte'

function fakeApi(initial: SettingsDto = { language: 'ru', theme: 'dark' }) {
  let stored = initial
  const api = {
    load: vi.fn(async () => stored),
    save: vi.fn(async (next: SettingsDto) => {
      stored = next
      return next
    }),
  } satisfies SettingsApi
  return { api, stored: () => stored }
}

describe('SettingsModel', () => {
  it('starts with the default settings', () => {
    const model = new SettingsModel(fakeApi().api)
    expect(DEFAULT_SETTINGS).toEqual({ language: 'ru', theme: 'dark' })
    expect(model.current).toEqual(DEFAULT_SETTINGS)
    expect(model.error).toBeNull()
  })

  it('loads saved settings', async () => {
    const { api } = fakeApi({ language: 'en', theme: 'dracula' })
    const model = new SettingsModel(api)
    await model.load()
    expect(model.language).toBe('en')
    expect(model.theme).toBe('dracula')
    expect(model.error).toBeNull()
  })

  it('replaces unknown loaded values with defaults', async () => {
    const model = new SettingsModel(fakeApi({ language: 'xx', theme: 'light' }).api)
    await model.load()
    expect(model.current).toEqual({ language: 'ru', theme: 'light' })

    const other = new SettingsModel(fakeApi({ language: 'en', theme: 'neon' }).api)
    await other.load()
    expect(other.current).toEqual({ language: 'en', theme: 'dark' })
  })

  it('falls back to defaults and reports a load failure', async () => {
    const { api } = fakeApi()
    api.load.mockRejectedValueOnce(new Error('broken'))
    const model = new SettingsModel(api)
    await model.load()
    expect(model.current).toEqual(DEFAULT_SETTINGS)
    expect(model.error).toBe('load')
  })

  it('saves a new language and keeps the theme', async () => {
    const { api, stored } = fakeApi({ language: 'ru', theme: 'ayu-dark' })
    const model = new SettingsModel(api)
    await model.load()
    await model.update({ language: 'en' })
    expect(model.current).toEqual({ language: 'en', theme: 'ayu-dark' })
    expect(stored()).toEqual({ language: 'en', theme: 'ayu-dark' })
  })

  it.each(['light', 'dracula', 'ayu-dark', 'gruvbox-dark', 'dark'] as const)('saves the %s theme', async (theme) => {
    const { api, stored } = fakeApi({ language: 'en', theme: theme === 'dark' ? 'light' : 'dark' })
    const model = new SettingsModel(api)
    await model.load()
    await model.update({ theme })
    expect(model.theme).toBe(theme)
    expect(stored()).toEqual({ language: 'en', theme })

    const restarted = new SettingsModel(api)
    await restarted.load()
    expect(restarted.current).toEqual({ language: 'en', theme })
  })

  it('applies a change before saving finishes', async () => {
    const { api } = fakeApi()
    let finish!: () => void
    api.save.mockImplementationOnce((next) => new Promise((resolve) => (finish = () => resolve(next))))
    const model = new SettingsModel(api)
    const pending = model.update({ theme: 'light' })
    expect(model.theme).toBe('light')
    await vi.waitFor(() => expect(finish).toBeTypeOf('function'))
    finish()
    await pending
  })

  it('does not save unchanged settings', async () => {
    const { api } = fakeApi()
    const model = new SettingsModel(api)
    await model.update({ language: 'ru', theme: 'dark' })
    expect(api.save).not.toHaveBeenCalled()
  })

  it('restores the previous settings when saving fails', async () => {
    const { api } = fakeApi()
    api.save.mockRejectedValueOnce(new Error('disk'))
    const model = new SettingsModel(api)
    await model.update({ theme: 'light' })
    expect(model.theme).toBe('dark')
    expect(model.error).toBe('save')

    await model.update({ theme: 'dracula' })
    expect(model.theme).toBe('dracula')
    expect(model.error).toBeNull()
  })

  it('saves quick consecutive changes in order', async () => {
    const { api, stored } = fakeApi()
    let finish!: () => void
    api.save.mockImplementationOnce(
      (next) =>
        new Promise((resolve) => {
          finish = () => resolve(next)
        }),
    )
    const model = new SettingsModel(api)
    const first = model.update({ language: 'en' })
    const second = model.update({ theme: 'gruvbox-dark' })
    expect(model.current).toEqual({ language: 'en', theme: 'gruvbox-dark' })
    await vi.waitFor(() => expect(finish).toBeTypeOf('function'))
    expect(api.save).toHaveBeenCalledTimes(1)
    finish()
    await Promise.all([first, second])
    expect(api.save.mock.calls.map(([s]) => s)).toEqual([
      { language: 'en', theme: 'dark' },
      { language: 'en', theme: 'gruvbox-dark' },
    ])
    expect(stored()).toEqual({ language: 'en', theme: 'gruvbox-dark' })
    expect(model.current).toEqual({ language: 'en', theme: 'gruvbox-dark' })
  })

  it('keeps a newer change when an older save fails', async () => {
    const { api, stored } = fakeApi()
    let fail!: () => void
    api.save.mockImplementationOnce(() => new Promise((_, reject) => (fail = () => reject(new Error('disk')))))
    const model = new SettingsModel(api)
    const first = model.update({ theme: 'light' })
    const second = model.update({ theme: 'dracula' })
    await vi.waitFor(() => expect(fail).toBeTypeOf('function'))
    fail()
    await Promise.all([first, second])
    expect(model.theme).toBe('dracula')
    expect(stored().theme).toBe('dracula')
    expect(model.error).toBeNull()
  })
})
