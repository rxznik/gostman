<script lang="ts">
  import { getSettings } from '@/entities/settings'
  import { getI18n } from '@/shared/i18n'
  import { changeLanguage, languageOptions } from '../model/change-language'

  const settings = getSettings()
  const { t } = getI18n()
</script>

<fieldset>
  <legend>{t('settings.language')}</legend>
  <div class="options">
    {#each languageOptions as option (option.value)}
      <label class={['option', { selected: settings.language === option.value }]}>
        <input
          type="radio"
          name="language"
          value={option.value}
          checked={settings.language === option.value}
          onchange={() => changeLanguage(settings, option.value)}
        />
        {t(option.label)}
      </label>
    {/each}
  </div>
</fieldset>

<style>
  fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: 8px;
    padding: 0;
    font-weight: 600;
  }

  .options {
    display: flex;
    gap: 8px;
  }

  .option {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    cursor: pointer;
  }

  .option:hover {
    background: var(--bg-hover);
  }

  .selected,
  .selected:hover {
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  input {
    margin: 0;
    accent-color: var(--accent);
  }
</style>
