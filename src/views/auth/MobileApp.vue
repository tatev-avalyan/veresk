<template>
  <div class="mobile-app-page">
    <img
      :src="appLogo"
      :alt="organizationName"
      class="mobile-app-page__logo"
    />
    <template v-if="appLink">
      <p class="mobile-app-page__text">
        {{ installAppText }}
      </p>
      <sm-button
        nativeType="button"
        type="primary"
        @click="handlerDownloadApp"
      >{{ t('upload') }}</sm-button>
    </template>
    <template v-else>
      <p class="mobile-app-page__text">
        {{ installAppText }}
      </p>
      <div class="mobile-app-page__links">
        <template v-for="(item, index) in appLinks">

          <a
            v-if="item.link"
            :key="index"
            :href="item.link"
            class="mobile-app-page__app-link"
          >
            <img
              :src="item.img"
              :alt="item.alt"
            />
          </a>
        </template>
      </div>
    </template>
  </div>
</template>
<i18n src="@/views/auth/messages.json"></i18n>
<script
  lang="ts"
  setup
>
import '@/views/auth/style.scss';
import { IAppSetting } from '@/@types/config';
import { computed } from 'vue';
import { getMobileOperatingSystem } from '@/utils/getMobileOS';
import { useI18n } from 'vue-i18n';
import { useStore } from 'vuex';

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

const store = useStore()

const { t } = useI18n();

// [START] Computed
const appSettings = computed((): IAppSetting => (
  store.getters['config/getAppSettings']
));

const themeStyle = computed((): string => (
  store.getters['config/getAppTheme']
));

const mobileOS = computed((): string => {
  return getMobileOperatingSystem();
});

const appLogo = computed((): string => appSettings.value.appIconFile || '');

const organizationName = computed((): string => appSettings.value.main_name || '');

const appLinks = computed(() => {
  return [
    {
      link: appSettings.value.appLinkIOS,
      img:
        themeStyle.value === 'dark'
          ? require('../../assets/images/app-icons/app-store.svg')
          : require('../../assets/images/app-icons/app-store-light.svg'),
      alt: 'AppStore',
    },
    {
      link: appSettings.value.appLinkAndroid,
      img:
        themeStyle.value === 'dark'
          ? require('../../assets/images/app-icons/google-play.svg')
          : require('../../assets/images/app-icons/google-play-light.svg'),
      alt: 'GooglePlay',
    },
    {
      link: appSettings.value.appLinkAppGallery,
      img:
        themeStyle.value === 'dark'
          ? require('../../assets/images/app-icons/app-gallery.svg')
          : require('../../assets/images/app-icons/app-gallery-light.svg'),
      alt: 'AppGallery',
    },
  ];
});

const platform = computed((): string | null => {
  return mobileOS.value ? mobileOS.value : null;
});

const appLink = computed((): string => {
  switch (mobileOS.value) {
    case 'Android':
      return appSettings.value.appLinkAndroid;
    case 'IOS':
      return appSettings.value.appLinkIOS;
    case 'Huawei':
      return appSettings.value.appLinkAppGallery;
    default:
      return '';
  }
});

const installAppText = computed((): string => {
  return appLink.value
    ? `${t('install_mobile_application')} ${organizationName.value} ${t(
      'for_phone',
    )} ${platform.value}`
    : `${t('install_mobile_application')} ${organizationName.value}`;
});
// [END] Computed

// [START] Watch
// watch(
//   () => mobileOS,
//   (val): void => {
//     if (!val || !mobileOS.value) return;
//     if (mobileOS.value === 'Android')
//       return document.location.replace(
//         'https://play.google.com/store/apps/details?id=sys_rom.amarant1',
//       );

//     if (mobileOS.value === 'IOS')
//       return document.location.replace(
//         'https://apps.apple.com/ru/app/жк-вереск/id6450738709',
//       );
//   },
//   { immediate: true },
// );
// [END] Watch

const handlerDownloadApp = (): void => document.location.replace(appLink.value);
</script>
