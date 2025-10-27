<template>
  <header class="auth-header">
    <div class="auth-header__wrapper">
      <router-link
        :to="{ name: 'Home' }"
        class="auth-header__logo"
      >
        <img
          :src="appLogo"
          :alt="organizationName"
        />
      </router-link>

      <div
        class="auth-header__actions"
        v-if="!hideActions"
      >
        <p class="auth-header__actions-text">{{ question }}</p>

        <sm-text-button
          class="auth-header__button"
          type="primary"
          @click="buttonHandle()"
        >
          {{ buttonText }}
        </sm-text-button>
      </div>
    </div>
  </header>
</template>

<i18n src="@/components/layout/SmAuthHeader/messages.json"></i18n>

<script lang="ts" setup>

import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useConfig } from '@/composables/config';
import { useI18n } from 'vue-i18n';

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';

import { IAppSetting } from '@/@types/config';

import '@/components/layout/SmAuthHeader/style.scss';

const { getAppSettings } = useConfig();
const $router = useRouter();
const { t } = useI18n();

const props = defineProps<{
  mode: string;
  hideActions?: boolean;
}>();

const appSettings: IAppSetting = getAppSettings();

const appLogo = computed((): string => appSettings.appIconFile || '');

const organizationName = computed((): string => appSettings.main_name || '');

const question = computed((): string => {
  if (props.mode === 'login') return t('have_not_account');
  if (props.mode === 'registration') return t('have_account_already');
  return '';
});

const buttonText = computed((): string => {
  if (props.mode === 'login') return t('register');
  if (props.mode === 'registration') return t('login');
  return '';
});

const buttonHandle = () => {
  if (props.mode === 'login') handleGoToRegisterPage();
  if (props.mode === 'registration') handleGoToLoginPage();
};

const handleGoToRegisterPage = (): void => {
  $router.push({ name: 'Register' });
};

const handleGoToLoginPage = (): void => {
  $router.push({ name: 'Login' });
};
</script>
