import { describe, expect, it, vi } from 'vitest'
import type { SettingsDto } from '@/shared/api'
import { SettingsModel } from './settings.svelte'

describe('SettingsModel change listener', () => {
  it('reports loaded, updated and restored settings', async () => {
    const save = vi.fn(async (s: SettingsDto) => s)
    const seen: SettingsDto[] = []
    const model = new SettingsModel({ load: async () => ({ language: 'en', theme: 'light' }), save }, (s) =>
      seen.push(s),
    )
    await model.load()
    await model.update({ theme: 'dracula' })
    save.mockRejectedValueOnce(new Error('disk'))
    await model.update({ theme: 'dark' })
    expect(seen).toEqual([
      { language: 'en', theme: 'light' },
      { language: 'en', theme: 'dracula' },
      { language: 'en', theme: 'dark' },
      { language: 'en', theme: 'dracula' },
    ])
  })
})
