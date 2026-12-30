<script lang="ts">
  import { getSettings } from '@/entities/settings'
  import { getI18n } from '@/shared/i18n'
  import { AppHeader } from '@/widgets/app-header'
  import { CollectionTree } from '@/widgets/collection-tree'
  import { RequestEditor } from '@/widgets/request-editor'
  import { ResponsePanel } from '@/widgets/response-panel'
  import { SettingsDialog, SettingsDialogState, settingsErrorKey } from '@/widgets/settings-dialog'
  import { LayoutModel } from './model/layout.svelte'
  import Divider from './ui/Divider.svelte'

  const settings = getSettings()
  const i18n = getI18n()

  const layout = new LayoutModel(window.innerWidth)
  const dialog = new SettingsDialogState()
  const errorKey = $derived(dialog.open ? null : settingsErrorKey(settings.error))
</script>

<div class={['shell', { resizing: layout.dragging !== null }]}>
  <AppHeader onsettings={() => dialog.show()} />
  <main bind:clientWidth={null, (width) => layout.setTotal(width ?? 0)}>
    <div class="slot" style:width="{layout.widths.collections}px">
      <CollectionTree />
    </div>
    <Divider {layout} divider="collections" label={i18n.t('layout.resizeCollections')} />
    <div class="slot" style:width="{layout.widths.request}px">
      <RequestEditor />
    </div>
    <Divider {layout} divider="request" label={i18n.t('layout.resizeResponse')} />
    <div class="slot rest">
      <ResponsePanel />
    </div>
  </main>
  {#if errorKey}
    <p class="toast" role="alert">{i18n.t(errorKey)}</p>
  {/if}
  <SettingsDialog dialogState={dialog} />
</div>

<style>
  .shell {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .resizing {
    cursor: col-resize;
    user-select: none;
  }

  main {
    display: flex;
    flex: 1;
    min-height: 0;
  }

  .slot {
    flex: none;
    min-width: 0;
    overflow: hidden;
  }

  .rest {
    flex: 1;
  }

  .toast {
    position: fixed;
    right: 16px;
    bottom: 16px;
    max-width: 360px;
    padding: 10px 14px;
    border: 1px solid var(--danger);
    border-radius: var(--radius);
    background: var(--bg-elevated);
    color: var(--danger);
    box-shadow: 0 8px 24px var(--shadow);
  }
</style>
