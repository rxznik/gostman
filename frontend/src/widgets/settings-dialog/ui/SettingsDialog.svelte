<script lang="ts">
  import type { Attachment } from 'svelte/attachments'
  import { getSettings } from '@/entities/settings'
  import { LanguageSwitcher } from '@/features/change-language'
  import { ThemeSwitcher } from '@/features/change-theme'
  import { getI18n } from '@/shared/i18n'
  import { IconButton } from '@/shared/ui'
  import { settingsErrorKey, type SettingsDialogState } from '../model/dialog.svelte'

  let { dialogState }: { dialogState: SettingsDialogState } = $props()

  const settings = getSettings()
  const { t } = getI18n()
  const errorKey = $derived(settingsErrorKey(settings.error))

  const modal: Attachment<HTMLDialogElement> = (dialog) => {
    dialog.showModal()
    return () => dialog.close()
  }

  function closeOnBackdrop(event: MouseEvent & { currentTarget: HTMLDialogElement }) {
    if (event.target === event.currentTarget) dialogState.hide()
  }
</script>

{#if dialogState.open}
  <dialog {@attach modal} aria-labelledby="settings-title" onclose={() => dialogState.hide()} onclick={closeOnBackdrop}>
    <div class="content">
      <header>
        <h2 id="settings-title">{t('settings.title')}</h2>
        <IconButton icon="close" label={t('settings.close')} onclick={() => dialogState.hide()} />
      </header>
      <LanguageSwitcher />
      <ThemeSwitcher />
      {#if errorKey}
        <p class="error" role="alert">{t(errorKey)}</p>
      {/if}
    </div>
  </dialog>
{/if}

<style>
  dialog {
    width: min(440px, calc(100vw - 32px));
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--bg-elevated);
    color: var(--text);
    box-shadow: 0 16px 48px var(--shadow);
  }

  dialog::backdrop {
    background: var(--overlay);
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding: 16px 18px 20px;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  h2 {
    font-size: 16px;
    font-weight: 600;
  }

  .error {
    color: var(--danger);
  }
</style>
