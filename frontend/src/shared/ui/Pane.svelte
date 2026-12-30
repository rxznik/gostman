<script lang="ts">
  import type { Snippet } from 'svelte'

  let { title, children }: { title: string; children: Snippet } = $props()
</script>

<section class="pane" aria-label={title}>
  <header>
    <h2>{title}</h2>
  </header>
  <div class="body">
    {@render children()}
  </div>
</section>

<style>
  .pane {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
    background: var(--pane-bg, var(--bg));
  }

  header {
    display: flex;
    flex: none;
    align-items: center;
    height: var(--pane-header-height);
    padding: 0 14px;
    border-bottom: 1px solid var(--border);
  }

  h2 {
    overflow: hidden;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-overflow: ellipsis;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--text-muted);
  }

  .body {
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: auto;
  }
</style>
