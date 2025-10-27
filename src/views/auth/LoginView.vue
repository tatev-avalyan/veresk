<template>
  <main class="auth-main">
    <div class="auth-main__content">
      <section class="auth-card auth-card--auth">
        <h1 class="auth-card__title">{{ t('authorization') }}</h1>
        <form
          class="auth-form"
          @submit.prevent="handleLogin"
        >
          <sm-input
            v-model="form.phone"
            :label="t('phone')"
            type="phone"
            autocomplete="tel"
            class="auth-form__input"
          />

          <sm-input
            v-model="form.password"
            :label="t('password')"
            type="password"
            :name="passwordField"
            :id="passwordField"
            :autocomplete="passwordField"
            class="auth-form__input"
          />

          <div class="auth-form__buttons">
            <sm-text-button
              class="auth-form__button auth-form__button--text"
              type="primary"
              @click="handleGoToRegisterPage"
            >
              {{ t('forgot_password') }}
            </sm-text-button>

            <sm-button
              nativeType="submit"
              class="auth-form__button"
              type="primary"
              :loading="isLoading"
              :disabled="isDisabledButton"
            >{{ t('auth_button') }}</sm-button>
          </div>
        </form>
      </section>
      <div class="auth-card auth-card--app">
        <div class="auth-app__content">
          <div class="auth-app__qr-code">
            <qrcode-vue
              :value="qrcodeValue"
              :background="qrcodeBackground"
              :foreground="qrcodeForeground"
              :size="168"
              render-as="svg"
              :class="qrcodeClass"
            />
          </div>
          <div class="auth-app__info">
            <h2 class="auth-app__label">{{ t('available_on_any_device') }}</h2>
            <div class="auth-app__text">
              <p>
                {{ t('app_text') }}
              </p>
              <p>{{ t('camera_qrcode') }}</p>
            </div>
          </div>
        </div>
        <div class="auth-app__links">
          <template v-for="(item, index) in appLinks">
            <a
              v-if="item.link"
              :key="index"
              :href="item.link"
              target="_blank"
              class="auth-app__link"
            >
              <img
                :src="item.img"
                :alt="item.alt"
              />
            </a>
          </template>
        </div>
      </div>
    </div>
  </main>
</template>
<i18n src="@/views/auth/messages.json"></i18n>
<script
  lang="ts"
  setup
>
import '@/views/auth/style.scss';
import { INotificationsPlugin } from '@/plugins/notifications/@types';

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import QrcodeVue, { Class } from 'qrcode.vue';
import { AxiosError } from 'axios';

import { ref, reactive, computed, inject } from 'vue';

import { useStore } from 'vuex';
import { useRouter, useRoute } from 'vue-router';
import { useConfig } from '@/composables/config';
import { useI18n } from 'vue-i18n';

import { IAppSetting } from '@/@types/config';

const { createPush } = inject('notifications-plugin') as INotificationsPlugin;
const { getStartView } = useConfig();
const store = useStore();
const router = useRouter();
const $route = useRoute();
const { t } = useI18n();

// [START] Types and interfaces
interface IForm {
  phone: string;
  password: string;
}
// [END] Types and interfaces

// [START] Data
const startView = getStartView();
const qrcodeClass: Class = 'qr-code-icon';
const form = reactive<IForm>({
  phone: '',
  password: '',
});
const isLoading = ref(false);
// [END] Data

// [START] Computed
const appSettings = computed((): IAppSetting => (
  store.getters['config/getAppSettings']
));

const themeStyle = computed((): string => (
  store.getters['config/getAppTheme']
));

const currentLocationRoot = computed((): string => {
  return document.location.origin;
});

const qrcodeValue = computed((): string => {
  return `${currentLocationRoot.value}/#/mp`;
});

const isDisabledButton = computed((): boolean => {
  return form.phone.length < 11 || !form.password.length;
});

const appElement = computed(() => {
  return document.querySelector('.app-wrapper') as HTMLElement;
});

const qrcodeBackground = computed((): string => {
  if (themeStyle.value === 'light') {
    return getComputedStyle(appElement.value).getPropertyValue('--SurfaceVariant2')
  }

  return getComputedStyle(appElement.value).getPropertyValue('--Primary')
});

const qrcodeForeground = computed((): string => {
  if (themeStyle.value === 'light') {
    return getComputedStyle(appElement.value).getPropertyValue('--Primary')
  }

  return getComputedStyle(appElement.value).getPropertyValue('--Surface')
});

const passwordField = computed((): string => {
  return localStorage.getItem('dontSavePassword') &&
    Boolean(localStorage.getItem('dontSavePassword'))
    ? 'new-password'
    : 'password';
});

const appLinks = computed(() => {
  return [
    {
      link: appSettings?.value.appLinkIOS,
      img:
        themeStyle.value === 'dark'
          ? require('../../assets/images/app-icons/app-store.svg')
          : require('../../assets/images/app-icons/app-store-light.svg'),
      alt: 'AppStore',
    },
    {
      link: appSettings?.value.appLinkAndroid,
      img:
        themeStyle.value === 'dark'
          ? require('../../assets/images/app-icons/google-play.svg')
          : require('../../assets/images/app-icons/google-play-light.svg'),
      alt: 'GooglePlay',
    },
    {
      link: appSettings?.value.appLinkAppGallery,
      img:
        themeStyle.value === 'dark'
          ? require('../../assets/images/app-icons/app-gallery.svg')
          : require('../../assets/images/app-icons/app-gallery-light.svg'),
      alt: 'AppGallery',
    },
  ];
});
// [END] Computed

// [START] Methods
const handleGoToRegisterPage = (): void => {
  router.push({ name: 'Register' });
};

const handleLogin = async () => {
  let errorMessage = '';

  errorMessage = '';

  isLoading.value = true;

  try {
    await store.dispatch('auth/login', form);

    const returnUrl = $route.query.returnUrl;
    console.log('returnUrl:', returnUrl);
    router.push(returnUrl || { name: startView });
  } catch (error: unknown) {
    errorMessage =
      error instanceof AxiosError && error.response?.status === 401
        ? t('incorrect_login_password')
        : t('error');

    createPush({
      type: 'error',
      message: errorMessage,
      duration: 6000,
    });
  } finally {
    isLoading.value = false;
  }
};
// [END] Methods
</script>

<style lang="scss">
.auth-app__content {
  display: flex;
  align-items: flex-start;
}

.auth-app__qr-code {
  max-height: 192px;
  border: 12px solid var(--primary);
  border-radius: var(--b-border-radius);
}

.theme-light .auth-app__qr-code {
  border: 12px solid var(--surface-variant-2);
}

.qr-code-icon {
  max-width: 168px;
  max-height: 168px;
}

.auth-app__info {
  margin-left: 16px;
}

.auth-app__label {
  @include text-h1;

  color: var(--on-surface-title);

  margin-block-end: calc(var(--b-padding-m) / 2);

  @media (min-width: $lg) {
    margin-block-end: var(--b-padding-m);
  }
}

.auth-app__text {
  p {
    @include text-main();

    &:last-of-type {
      margin-block-start: calc(var(--b-padding-m) / 2);

      @media (min-width: $lg) {
        margin-block-start: var(--b-padding);
      }
    }
  }
}

.auth-app__links {
  display: flex;
  justify-content: space-around;

  width: 100%;
  margin-top: 28px;
}

.auth-app__link {
  margin-right: 8px;

  &:last-of-type {
    margin: 0;
  }

  img {
    object-fit: contain;
    max-width: 100%;
    max-height: 100%;
  }
}
</style>
