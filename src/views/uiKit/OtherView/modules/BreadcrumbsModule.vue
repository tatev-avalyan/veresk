<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Хлебные крошки</h2>
    <p class="uikit__prop">
      Расположение: <code>/src/components/ui/SmBreadcrumbs</code>
    </p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <SmBreadcrumbs 
        :items="[
          {
            text: 'Название ссылки',
            route: { name: 'Название роута' },
          }
        ]"
      />
    ` }}</pre>

    <div class="others__content">
      <SmBreadcrumbs :items="breadcrumbs" />
    </div>
  </section>
</template>

<script lang="ts" setup>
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
