import { DEFAULT_PANES, fitPanes, keyboardDelta, paneWidths, resizePane, type Divider, type Panes } from '@/shared/lib/panes'

export class LayoutModel {
  #panes = $state.raw<Panes>({ ...DEFAULT_PANES })
  #total = $state(0)
  #dragging = $state<Divider | null>(null)
  #origin: { x: number; panes: Panes } | null = null

  #fitted = $derived(fitPanes(this.#panes, this.#total))
  #widths = $derived(paneWidths(this.#fitted, this.#total))

  constructor(total: number) {
    this.#total = total
  }

  get total(): number {
    return this.#total
  }

  get widths() {
    return this.#widths
  }

  get dragging(): Divider | null {
    return this.#dragging
  }

  setTotal(total: number): void {
    if (total > 0) this.#total = total
  }

  startDrag(divider: Divider, x: number): void {
    this.#origin = { x, panes: this.#fitted }
    this.#dragging = divider
  }

  drag(x: number): void {
    if (!this.#origin || !this.#dragging) return
    this.#panes = resizePane(this.#origin.panes, this.#dragging, x - this.#origin.x, this.#total)
  }

  endDrag(): void {
    this.#origin = null
    this.#dragging = null
  }

  nudge(divider: Divider, key: string, shift: boolean): boolean {
    const delta = keyboardDelta(key, shift)
    if (delta === 0) return false
    this.#panes = resizePane(this.#fitted, divider, delta, this.#total)
    return true
  }
}
