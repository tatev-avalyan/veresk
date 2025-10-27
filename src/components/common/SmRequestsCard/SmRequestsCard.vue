<template>
  <div class="requests-card">
    <sm-second-button @click="clickHandler()">{{
      t('create_request')
    }}</sm-second-button>

    <div class="requests-card__icon-wrap">
      <sm-icon
        name="chat"
        class="requests-card__icon"
      />
    </div>
  </div>
</template>

<i18n src="@/components/common/SmRequestsCard/messages.json"></i18n>
<script lang="ts" setup>
import { useI18n } from 'vue-i18n';

import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';

import '@/components/common/SmRequestsCard/style.scss';

const { t } = useI18n();
const router = useRouter();
const store = useStore();

const clickHandler = async () => {
  try {
    const result = await store.dispatch('accounting/fetchInfo');

    if (result.Data.length) router.push({ name: 'NewRequest' });
  } catch (error) {
    throw Error(`Ошибка при получении списка лицевых счетов: ${error}`);
  }
};
</script>
