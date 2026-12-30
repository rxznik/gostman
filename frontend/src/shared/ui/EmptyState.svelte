<script lang="ts">
  import Icon, { type IconName } from './Icon.svelte'

  let { icon, title, hint }: { icon: IconName; title: string; hint: string } = $props()
</script>

<div class="empty">
  <span class="icon"><Icon name={icon} size={22} /></span>
  <h3>{title}</h3>
  <p>{hint}</p>
</div>

<style>
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    max-width: 280px;
    margin: auto;
    padding: 24px;
    text-align: center;
  }

  .icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-bottom: 6px;
    border-radius: 12px;
    background: var(--accent-soft);
    color: var(--accent);
  }

  h3 {
    font-size: 14px;
    font-weight: 600;
  }

  p {
    color: var(--text-muted);
  }
</style>
