# Компонент SmBreadcrumbs

## Описание

`SmBreadcrumbs` - компонент 'Хлебные крошки' для навигации между страницами

## Использование:

```Vue
<template>
  <SmBreadcrumbs :items="breadcrumbs" />
</template>

<script setup>
import { IBreadcrumbsItem } from '@/components/ui/SmBreadcrumbs/@types';
import { RouteRecordRaw } from 'vue-router';

import '../style.scss';

import { ref } from 'vue';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';

const breadcrumbs = ref<IBreadcrumbsItem[]>([
  {
    text: 'Главная',
    route: { name: 'Home' } as RouteRecordRaw,
  },
  {
    text: 'Разное',
  },
]);
</script>
```

## Props

| Параметр | Значение по умолчанию | Описание                                                                                                             |
| :------- | :-------------------- | :------------------------------------------------------------------------------------------------------------------- |
| `items`  | `[]`                  | Массив роутов. Каждый роут представлен объектом с полями `text`, `route`, где `route` - объект с параметром `name` . |
