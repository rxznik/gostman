<script lang="ts">
  import { getI18n } from '@/shared/i18n'
  import { EmptyState, Pane } from '@/shared/ui'

  const { t } = getI18n()
</script>

<Pane --pane-bg="var(--bg-sidebar)" title={t('collections.title')}>
  <EmptyState icon="folder" title={t('collections.emptyTitle')} hint={t('collections.emptyHint')} />
</Pane>
