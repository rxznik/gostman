<script lang="ts">
  import { MIN_PANE, type Divider } from '@/shared/lib/panes'
  import type { LayoutModel } from '../model/layout.svelte'

  let { layout, divider, label }: { layout: LayoutModel; divider: Divider; label: string } = $props()

  function onpointerdown(event: PointerEvent & { currentTarget: HTMLElement }) {
    if (event.button !== 0) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    layout.startDrag(divider, event.clientX)
  }

  function onkeydown(event: KeyboardEvent) {
    if (layout.nudge(divider, event.key, event.shiftKey)) event.preventDefault()
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
  class={['divider', { active: layout.dragging === divider }]}
  role="separator"
  tabindex="0"
  aria-orientation="vertical"
  aria-label={label}
  aria-valuemin={MIN_PANE[divider]}
  aria-valuemax={layout.total}
  aria-valuenow={Math.round(layout.widths[divider])}
  {onpointerdown}
  onpointermove={(event) => layout.drag(event.clientX)}
  onlostpointercapture={() => layout.endDrag()}
  {onkeydown}
></div>

<style>
  .divider {
    position: relative;
    z-index: 1;
    flex: none;
    width: 0;
    cursor: col-resize;
    touch-action: none;
  }

  .divider::before {
    content: '';
    position: absolute;
    inset: 0 -4px;
  }

  .divider::after {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 1px;
    background: var(--border);
  }

  .divider:hover::after,
  .divider:focus-visible::after,
  .active::after {
    left: -1px;
    width: 3px;
    background: var(--accent);
  }

  .divider:focus-visible {
    outline: none;
  }
</style>
