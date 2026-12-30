export const THEMES = ['dark', 'light', 'dracula', 'ayu-dark', 'gruvbox-dark'] as const
export type Theme = (typeof THEMES)[number]

export function isTheme(value: string): value is Theme {
  return (THEMES as readonly string[]).includes(value)
}

export function applyTheme(root: { dataset: Record<string, string | undefined> }, theme: Theme): void {
  root.dataset.theme = theme
}
