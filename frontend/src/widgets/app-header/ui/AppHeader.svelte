<script lang="ts">
  import { getI18n } from '@/shared/i18n'
  import { Icon, IconButton } from '@/shared/ui'

  let { onsettings }: { onsettings: () => void } = $props()

  const { t } = getI18n()
</script>

<header>
  <span class="logo"><Icon name="logo" size={14} /></span>
  <h1>{t('app.name')}</h1>
  <span class="workspace">{t('app.workspace')}</span>
  <div class="actions">
    <IconButton icon="settings" label={t('settings.open')} onclick={onsettings} />
  </div>
</header>

<style>
  header {
    display: flex;
    flex: none;
    align-items: center;
    gap: 10px;
    height: var(--header-height);
    padding: 0 10px 0 14px;
    border-bottom: 1px solid var(--border);
    background: var(--bg-header);
    user-select: none;
  }

  .logo {
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: var(--radius);
    background: var(--accent);
    color: var(--accent-text);
  }

  h1 {
    font-size: 14px;
    font-weight: 700;
  }

  .workspace {
    padding-left: 10px;
    border-left: 1px solid var(--border);
    color: var(--text-muted);
  }

  .actions {
    margin-left: auto;
  }
</style>
