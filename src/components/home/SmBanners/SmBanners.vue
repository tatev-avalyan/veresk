<template>
  <div class="banners">
    <div
      v-if="appSettings.showEmergencyPhoneOnRequest"
      class="banner banner--emergency"
    >
      <h3 class="banner__title">{{ t('emergency.title') }}</h3>
      <p class="banner__text">
        {{ t('emergency.text') }}
      </p>
      <p
        class="banner__text banner__text--phones"
        v-html="t('emergency.text2')"
      ></p>
      <ul class="banner__phones">
        <li
          v-for="(phone, i) in dispatcherPhones"
          :key="`dispatcher-phone-${i}`"
        >
          <a
            :href="`tel:${phone}`"
            target="_blank"
            class="banner__phone"
          >
            <sm-second-button>{{ phone }}</sm-second-button>
          </a>
        </li>
      </ul>

      <div class="banner__bg-images">
        <the-firefighter class="banner__illustration banner__illustration--firefighter"></the-firefighter>
        <the-lenta class="banner__illustration banner__illustration--lenta"></the-lenta>
      </div>
    </div>

    <div class="banner banner--apps">
      <h3 class="banner__title">{{ t('apps.title') }}</h3>
      <p class="banner__text">
        {{ t('apps.text') }}
      </p>
      <ul class="banner__apps">
        <template
          v-for="(app, i) in appLiks"
          :key="`app-link-${i}`"
        >
          <li v-if="app.link">
            <a
              :href="app.link"
              target="_blank"
            >
              <sm-icon
                :name="app.icon"
                class="banner__app-icon"
              />
            </a>
          </li>
        </template>
      </ul>

      <div class="banner__bg-images">
        <mobile-app class="banner__illustration banner__illustration--mobile"></mobile-app>
      </div>
    </div>
  </div>
</template>

<i18n src="@/components/home/SmBanners/messages.json"></i18n>

<script lang="ts" setup>
import '@/components/home/SmBanners/style.scss';

import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useConfig } from '@/composables/config';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';
import TheFirefighter from '@/components/illustrations/TheFirefighter.vue';
import TheLenta from '@/components/illustrations/TheLenta.vue';
import MobileApp from '@/components/illustrations/MobileApp.vue';

// Declare

interface IAppLink {
  link: string | null
  icon: string
}

// Composables

const { t } = useI18n();
const { getAppSettings } = useConfig()

// Data

const appSettings = getAppSettings()

// Computed

const dispatcherPhones = computed((): string[] => {
  const phonesString = appSettings.dispatcherPhone || ''

  if (phonesString.length) {
    const phonesArr = phonesString.split(', ')

    return phonesArr
  }

  return []
})

const appLiks = computed((): IAppLink[] => (
  [
    {
      link: appSettings.appLinkAndroid,
      icon: 'googlePlay'
    },
    {
      link: appSettings.appLinkIOS,
      icon: 'appStore'
    },
    {
      link: appSettings.appLinkAppGallery,
      icon: 'appGallery'
    },
  ]
))
</script>
