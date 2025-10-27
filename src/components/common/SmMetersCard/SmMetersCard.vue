<template>
  <div class="meters-notification-card">
    <p class="meters-notification-card__title">
      {{ t('meters', props.count) }}
    </p>
    <p class="meters-notification-card__subtitle">
      {{ t('pending') }}
    </p>

    <div class="meters-notification-card__icon-wrap">
      <sm-icon
        name="Meter"
        class="meters-notification-card__icon"
      />
    </div>
  </div>
</template>

<i18n src="@/components/common/SmMetersCard/messages.json"></i18n>
<script lang="ts" setup>
import { useI18n } from 'vue-i18n';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/common/SmMetersCard/style.scss';

const { t } = useI18n()

// [START] Props
const props = defineProps<{
  count: number;
}>();
// [END] Props
</script>
