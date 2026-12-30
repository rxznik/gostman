<script lang="ts">
  import { getI18n } from '@/shared/i18n'
  import { EmptyState, Pane } from '@/shared/ui'

  const { t } = getI18n()
</script>

<Pane title={t('request.title')}>
  <EmptyState icon="send" title={t('request.emptyTitle')} hint={t('request.emptyHint')} />
</Pane>
