<script lang="ts">
  import { getSettings } from '@/entities/settings'
  import { getI18n } from '@/shared/i18n'
  import { changeTheme, themeOptions } from '../model/change-theme'

  const settings = getSettings()
  const { t } = getI18n()
</script>

<fieldset>
  <legend>{t('settings.theme')}</legend>
  <div class="options">
    {#each themeOptions as option (option.value)}
      <label class={['option', { selected: settings.theme === option.value }]}>
        <input
          type="radio"
          name="theme"
          value={option.value}
          checked={settings.theme === option.value}
          onchange={() => changeTheme(settings, option.value)}
        />
        <span class="swatch" data-theme={option.value} aria-hidden="true"></span>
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
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .option {
    display: flex;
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

  .swatch {
    flex: none;
    width: 22px;
    height: 16px;
    border: 1px solid var(--border);
    border-radius: 4px;
    background: linear-gradient(135deg, var(--bg) 55%, var(--accent) 55%);
  }
</style>
