# Компонент TheAccordion

## Описание

`TheAccordion` - это компонент, предназначенный для отображения списка аккордеонов. Он использует компонент `TheAccordionItem` для рендеринга отдельных элементов.

## Использование:

```Vue
<template>
  <div>
    <TheAccordion :items="accordionItems" />
  </div>
</template>

<script setup lang="ts">
import TheAccordion from '@/components/ui/accordion/TheAccordion/TheAccordion.vue';

const accordionItems = [
  { title: 'Раздел 1', text: 'Содержимое для раздела 1.' },
  { title: 'Раздел 2', text: 'Содержимое для раздела 2.' },
];
</script>
```

## Props

| Параметр | Значение по умолчанию | Описание                                                                                                                                       |
| :------- | :-------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`  | `[]`                  | Массив объектов, представляющих элементы аккордеона. Каждый элемент должен иметь `title` (`string` или `null`) и `text` (`string` или `null`). |
