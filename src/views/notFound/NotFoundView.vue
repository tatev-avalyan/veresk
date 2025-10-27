<template>
  <div class="not-found-view">
    <div class="not-found-view__text-block">
      <h2 class="not-found-view__header">404</h2>
      <h3 class="not-found-view__header-description">Похоже на беспорядок</h3>
      <p class="not-found-view__text">
        Не волнуйтесь, сервис продолжает работать в штатном режиме, а пока вы
        можете
        <router-link
          :to="{ name: 'Home' }"
          class="not-found-view__text--link"
        >вернуться на главную</router-link>,
        <router-link
          :to="{ name: 'Payment' }"
          class="not-found-view__text--link"
        >оплатить счета</router-link>,
        <router-link
          :to="{ name: 'Meters' }"
          class="not-found-view__text--link"
        >внести показания</router-link>
        или
        <router-link
          :to="{ name: 'Requests', query: { tab: 0 } }"
          class="not-found-view__text--link"
        >создать заявку</router-link>.
      </p>
    </div>
    <page-not-found class="not-found-view__image"></page-not-found>
  </div>
</template>

<script lang="ts" setup>
import './style.scss';
import PageNotFound from '@/components/illustrations/PageNotFound.vue';
</script>
