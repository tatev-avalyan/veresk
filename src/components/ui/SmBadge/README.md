# Компонент SmBadge
# Компонент SmBadge

## Описание

`SmBadge` - это компонент, предназначенный для отображения значка.
`SmBadge` - это компонент, предназначенный для отображения значка.

## Использование:

```Vue
<template>
  <sm-badge :size="badgeSize" :title="badgeTitle" :value="badgeValue" />
</template>

<script lang="ts" setup>
import SmBadge from '@/components/ui/SmBadge/SmBadge.vue';
import SmBadge from '@/components/ui/SmBadge/SmBadge.vue';

const { size, title, value } = defineProps(['size', 'title', 'value']);
const badgeSize = ref(size || 'small');
const badgeTitle = ref(title || '');
const badgeValue = ref(value || 'Default Value');
</script>
```

## Props

| Параметр | Значение по умолчанию | Описание                                                                                        |
| :------- | :-------------------- | :---------------------------------------------------------------------------------------------- |
| `size`   | `'small'`             | Определяет размер значка. Доступные значения: `'small'`, `'middle'`, `'big'`.                   |
| `title`  | `''`                  | Опциональный текст, который отображается при наведении на значок. Доступные значения: `string`. |
| `value`  |                       | Текстовое значение, отображаемое в значке. Доступные значения: `string`. Обязательный параметр. |
