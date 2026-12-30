<script lang="ts">
  import { getI18n } from '@/shared/i18n'
  import { EmptyState, Pane } from '@/shared/ui'

  const { t } = getI18n()
</script>

<Pane title={t('response.title')}>
  <EmptyState icon="response" title={t('response.emptyTitle')} hint={t('response.emptyHint')} />
</Pane>
