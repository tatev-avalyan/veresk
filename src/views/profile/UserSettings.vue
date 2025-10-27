<template>
  <sm-breadcrumbs :items="breadcrumbs" />
  <section class="settings">
    <sm-page-header :title="t('settings_title')" />

    <form
      class="page-block"
      @submit.prevent
    >
      <h2 class="page-block__title">{{ t('settings_security_title') }}</h2>

      <div class="page-block-row">
        <p>{{ t('settings_dont_save_password') }}</p>
        <div class="page-block__switcher">
          <the-switcher v-model="form.dontSavePassword" />
        </div>
      </div>
      <router-link
        :to="{ name: 'SettingsPassword' }"
        class="page-block-row page-block-row--button"
      >
        <p>{{ t('settings_change_password') }}</p>
        <sm-icon name="ChevronRight" />
      </router-link>
    </form>

    <div class="page-block">
      <h2 class="page-block__title">{{ t('settings_meter_values_title') }}</h2>

      <div class="page-block-row">
        <p>{{ t('settings_hide_out_of_order_instrument') }}</p>
        <div class="page-block__switcher">
          <the-switcher
            v-model="form.hideDisabledMeters"
            @switch="handleUpdateProfile('hideDisabledMeters')"
          />
        </div>
      </div>

      <div class="page-block-row">
        <p>{{ t('settings_refuse_from_paper_bills') }}</p>
        <div class="page-block__switcher">
          <the-switcher
            v-model="form.onlyElectronicBills"
            @switch="handleUpdateProfile('onlyElectronicBills')"
          />
        </div>
      </div>
    </div>

    <div class="page-block">
      <h2 class="page-block__title">{{ t('settings_language_title') }}</h2>

      <the-radioset
        v-model="form.language"
        :list="languagesList"
        @check="handleChangeLanguage"
      />
    </div>
  </section>
</template>
<i18n src="@/views/profile/messages.json"></i18n>
<script
  lang="ts"
  setup
>
import '@/views/profile/style.scss';
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types';
import i18n from '@/plugins/i18n';

import { RouteRecordRaw } from 'vue-router';

import { ref, inject, computed, watch } from 'vue';
import { useConfig } from '@/composables/config';
import { useStore } from 'vuex';
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;
import { useUser } from '@/composables/useUser';
import { useI18n } from 'vue-i18n';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import TheSwitcher from '@/components/ui/form/TheSwitcher/TheSwitcher.vue';
import TheRadioset from '@/components/ui/form/TheRadioset/TheRadioset.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

const { updateProfile } = useUser();
const { t } = useI18n();
const { getLanguage } = useConfig();

// [START] Types and interfaces
interface IForm {
  dontSavePassword: boolean;
  hideDisabledMeters: boolean;
  onlyElectronicBills: boolean;
  language: any;
}

interface IBreadcrumbsItem {
  text: string;
  route?: RouteRecordRaw;
}
// [END] Types and interfaces

// [START] Variables
const store = useStore();
// const breadcrumbs = ref<IBreadcrumbsItem[]>([
//   {
//     text: t('breadcrumbs.profile'),
//     route: { name: 'Profile' } as RouteRecordRaw,
//   },
//   {
//     text: t('breadcrumbs.settings'),
//   },
// ]);
const form = ref<IForm>({
  dontSavePassword: false,
  onlyElectronicBills: false,
  hideDisabledMeters: false,
  language: getLanguage(),
});
// [END] Variables

// [START] Watch
watch(
  () => form?.value.dontSavePassword,
  (val: boolean): void => {
    if (val) {
      localStorage.setItem('dontSavePassword', 'true');
      createSuccessPush();
    } else {
      localStorage.removeItem('dontSavePassword');
      createSuccessPush();
    }
  },
);
// [END] Watch

// [START] Computed
const breadcrumbs = computed((): IBreadcrumbsItem[] => {
  return [
    {
      text: t('breadcrumbs.profile'),
      route: { name: 'Profile' } as RouteRecordRaw,
    },
    {
      text: t('breadcrumbs.settings'),
    },
  ];
});

const languagesList = computed(() => {
  return [
    {
      dataValue: 'ru',
      label: t('settings_language_ru'),
    },
    {
      dataValue: 'en',
      label: 'English',
    },
    // {
    //   dataValue: 'ua',
    //   label: 'Український',
    // },
    // {
    //   dataValue: 'es',
    //   label: 'Español',
    // },
  ];
});

const user = computed(() => {
  return store.getters['user/getUser'];
});

const dontSavePassword = computed((): boolean => {
  return localStorage.getItem('dontSavePassword')
    ? Boolean(localStorage.getItem('dontSavePassword'))
    : false;
});

const language = computed((): string => {
  return localStorage.getItem('language');
});
// [END] Computed

// [START] Methods
const setInitialForm = (): void => {
  const { onlyElectronicBills, hideDisabledMeters } = user.value;

  form.value.dontSavePassword = dontSavePassword.value;
  form.value.onlyElectronicBills = Boolean(onlyElectronicBills);
  form.value.hideDisabledMeters = hideDisabledMeters;
  form.value.language = language.value;
};

setInitialForm();

const createSuccessPush = (): void => {
  createPush({
    type: 'success',
    message: t('success_update_message'),
    duration: 3000,
  });
};

const handleChangeLanguage = (value): void => {
  localStorage.setItem('language', value);
  i18n.global.locale.value = value;
};

const handleUpdateProfile = async (key: string) => {
  try {
    const paramData = {
      [key]: form[key],
    };

    const result = await updateProfile(paramData);

    const { isSucceed, error } = result;
    if (error) {
      createPush({
        type: 'error',
        message: error,
        duration: 3000,
      });
      setTimeout(() => {
        form[key] = !form[key];
      }, 500);
    }
    if (isSucceed) {
      createSuccessPush();

      const userData = {
        ...user.value,
        ...paramData,
      };
      // FIXME: Убрать это безобразие. Вызывать нормально экшен
      store.commit('account/SET_USER_DATA', userData);
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: t('error'),
      duration: 3000,
    });
  }
};
// [END] Methods
</script>
