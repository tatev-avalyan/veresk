<template>
  <h2 class="uikit__title">Общее</h2>
  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/SmButton</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
      <SmButton 
        native-type="button" // Нативный тип кнопки: 'submit' || 'button' (По-умолчанию: 'button'. Не обязательный)
        disabled // Неактивная (По-умолчанию: false. Не обязательный)
        loading // Состояние загрузки (По-умолчанию: false. Не обязательный)
        type="primary" // Тип: 'primary' || 'secondary' || 'error' || 'text' (Обязательный)
        title="Подсказка" // Текст подсказки при наведении (Не обязательный)
        tab-index="0" // Порядок при табуляции по элементам (По-умолчанию: 0. Не обязательный)
        aria-label="" // Название кнопки для доступности (Не обязательный)
      >
        Disabled loading // Слот default
      </SmButton>
    ` }}</pre>

  <div class="buttons__grid">
    <div class="buttons__cell">
      <p class="buttons__cell-title">Primary</p>
      <SmButton type="primary">Primary</SmButton>
      <SmButton
        type="primary"
        loading
      >Primary Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Secondary</p>
      <SmButton type="secondary">Secondary</SmButton>
      <SmButton
        type="secondary"
        loading
      >Secondary Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Success</p>
      <SmButton type="success">Success</SmButton>
      <SmButton
        type="success"
        loading
      >Success Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">error</p>
      <SmButton type="error">error</SmButton>
      <SmButton
        type="error"
        loading
      >error Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Warning</p>
      <SmButton type="warning">Warning</SmButton>
      <SmButton
        type="warning"
        loading
      >Warning Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Info</p>
      <SmButton type="info">Info</SmButton>
      <SmButton
        type="info"
        loading
      >Info Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Text</p>
      <SmButton type="text">Text</SmButton>
      <SmButton
        type="text"
        loading
      >Text Loading</SmButton>
    </div>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Disabled</p>
      <SmButton
        type="primary"
        disabled
      >Disabled</SmButton>
      <SmButton
        type="primary"
        disabled
        loading
      >Disabled loading</SmButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
</script>