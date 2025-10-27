<template>
  <div class="request-emergency-banner">
    <p
      class="request-emergency-banner__text"
      v-html="t('text')"
    ></p>

    <ul class="request-emergency-banner__phones">
      <li
        v-for="(phone, i) in dispatcherPhones"
        :key="`dispatcher-phone-${i}`"
      >
        <a
          :href="`tel:${phone}`"
          target="_blank"
          class="request-emergency-banner__phone"
        >
          <sm-second-button>{{ phone }}</sm-second-button>
        </a>
      </li>
    </ul>

    <div class="request-emergency-banner__illustrations">
      <the-firefighter
        class="request-emergency-banner__illustration request-emergency-banner__illustration--firefighter"></the-firefighter>
      <the-lenta class="request-emergency-banner__illustration request-emergency-banner__illustration--lenta"></the-lenta>
    </div>
  </div>
</template>

<i18n src="@/components/requests/SmEmergencyBanner/messages.json"></i18n>

<script lang="ts" setup>
import '@/components/requests/SmEmergencyBanner/style.scss';
import { computed } from "vue";
import { useI18n } from 'vue-i18n';
import { useConfig } from '@/composables/config';
import TheFirefighter from '@/components/illustrations/TheFirefighter.vue';
import TheLenta from '@/components/illustrations/TheLenta.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';

const { t } = useI18n();
const { getAppSettings } = useConfig();

const appSettings = getAppSettings()

const dispatcherPhones = computed((): string[] => {
  const phonesString = appSettings.dispatcherPhone || ''

  if (phonesString.length) {
    const phonesArr = phonesString.split(', ')

    return phonesArr
  }

  return []
})
</script>