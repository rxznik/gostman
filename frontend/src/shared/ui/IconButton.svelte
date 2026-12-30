<script lang="ts">
  import Icon, { type IconName } from './Icon.svelte'

  let { icon, label, onclick }: { icon: IconName; label: string; onclick: () => void } = $props()
</script>

<button type="button" aria-label={label} title={label} {onclick}>
  <Icon name={icon} />
</button>

<style>
  button {
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border: 0;
    border-radius: var(--radius);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
  }

  button:hover {
    background: var(--bg-hover);
    color: var(--text);
  }
</style>
