<template>
  <article class="account-item">
    <div class="account-item__head">
      <div class="account-item__title-block">
        <h3 class="account-item__title">{{ title }}</h3>
        <p class="account-item__number">№ {{ number }}</p>
      </div>
      <div class="account-item__payment-block">
        <h3 class="account-item__sum">{{ sum || 0 }} ₽</h3>
        <p class="account-item__date">На {{ date }}</p>
      </div>
    </div>

    <div class="account-item__body">
      <p class="account-item__adress">{{ address }}</p>
      <p class="account-item__company">{{ company }}</p>
    </div>

    <div
      v-if="showControls"
      class="account-item__controls"
    >
      <router-link :to="(link as RouteLocationRaw)"><sm-second-button>{{
          t('move_to_payment')
        }}</sm-second-button></router-link>
    </div>
  </article>
</template>
<i18n src="./messages.json"></i18n>

<script
  lang="ts"
  setup
>
import { computed } from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import { useI18n } from 'vue-i18n';

import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';

const { t } = useI18n();

const props = withDefaults(
  defineProps<{
    title: string;
    number: string | number;
    sum: string | number;
    date: string;
    address: string;
    company: string;
    link?: RouteLocationRaw;
    viewControls?: boolean;
  }>(),
  {
    viewControls: true,
  },
);

const showControls = computed(
  () => props.viewControls && props.link !== undefined,
);
</script>

<style lang="scss">
// FIXME: Рома издевался что ли? Почему тут стили?
.account-item {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background-color: var(--Surface);

  & h3 {
    @include text-main;
  }

  & p {
    @include text-mini;
    color: var(--Label);
  }

  .account-item__head {
    display: flex;
    justify-content: space-between;
    gap: 30px;

    & p {
      color: var(--OnSurfaceLabel);
    }
  }

  .account-item__sum {
    @include text-h2();
    text-align: end;
  }

  .account-item__date {
    text-align: end;
  }

  .account-item__body {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .account-item__controls {
    margin-top: auto;
  }
}
</style>
