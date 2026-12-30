import { describe, expect, it, vi } from 'vitest'
import { createSettingsApi } from './settings'

describe('createSettingsApi', () => {
  it('loads settings through the binding', async () => {
    const binding = {
      Get: vi.fn(async () => ({ language: 'en', theme: 'light' })),
      Update: vi.fn(),
    }
    await expect(createSettingsApi(binding).load()).resolves.toEqual({ language: 'en', theme: 'light' })
    expect(binding.Get).toHaveBeenCalledOnce()
  })

  it('saves a plain copy of the settings', async () => {
    const binding = {
      Get: vi.fn(),
      Update: vi.fn(async (s: { language: string; theme: string }) => s),
    }
    const input = { language: 'ru', theme: 'dracula', extra: true }
    await expect(createSettingsApi(binding).save(input)).resolves.toEqual({ language: 'ru', theme: 'dracula' })
    const sent = binding.Update.mock.calls[0][0]
    expect(sent).toEqual({ language: 'ru', theme: 'dracula' })
    expect(sent).not.toBe(input)
  })

  it('propagates binding errors', async () => {
    const failure = new Error('disk')
    const binding = {
      Get: vi.fn(async () => Promise.reject(failure)),
      Update: vi.fn(async () => Promise.reject(failure)),
    }
    const api = createSettingsApi(binding)
    await expect(api.load()).rejects.toBe(failure)
    await expect(api.save({ language: 'ru', theme: 'dark' })).rejects.toBe(failure)
  })
})
