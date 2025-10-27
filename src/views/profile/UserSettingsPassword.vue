<template>
  <sm-breadcrumbs :items="breadcrumbs" />
  <section class="settings">
    <sm-page-header :title="t('change_password_title')" />

    <form
      class="page-block"
      @submit.prevent="handleChangePassword"
    >
      <div class="page-block-rows">
        <div class="page-block-row">
          <sm-input
            v-model="form.password"
            id="password"
            name="password"
            type="password"
            autocomplete="off"
            :label="t('password')"
            :hint="t('password_validation')"
            :error="errors.password"
          />
        </div>
        <div class="page-block-row">
          <sm-input
            v-model="form.confirmPassword"
            type="password"
            id="new-password"
            name="new-password"
            autocomplete="off"
            :error="errors.confirmPassword"
            :label="t('password_confirm')"
          />
        </div>
      </div>

      <div class="page-block__buttons">
        <sm-button
          native-type="submit"
          type="primary"
          class="page-block-primary-button"
          :loading="isLoadingChangePasswordButton"
          :disabled="isChangePasswordButtonDisabled"
        >{{ t('change_password_button') }}</sm-button>
      </div>
    </form>
  </section>
</template>
<i18n src="@/views/profile/messages.json"></i18n>
<script
  lang="ts"
  setup
>
import '@/views/profile/style.scss';
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types';

import { RouteRecordRaw } from 'vue-router';

import { ref, reactive, inject, computed } from 'vue';
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;
import { useUser } from '@/composables/useUser';
import { useI18n } from 'vue-i18n';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

const { changePassword } = useUser();
const { t } = useI18n();

// [START] Types and interfaces
interface IForm {
  password: string;
  confirmPassword: string;
}

interface IBreadcrumbsItem {
  text: string;
  route?: RouteRecordRaw;
}

interface IErrors {
  password: string;
  confirmPassword: string;
}
// [END] Types and interfaces

// [START] Variables
const form = reactive<IForm>({
  password: '',
  confirmPassword: '',
});
const breadcrumbs = ref<IBreadcrumbsItem[]>([
  {
    text: t('breadcrumbs.profile'),
    route: { name: 'Profile' } as RouteRecordRaw,
  },
  {
    text: t('breadcrumbs.settings'),
    route: { name: 'Settings' } as RouteRecordRaw,
  },
  {
    text: t('settings_change_password'),
  },
]);
const errors = reactive<IErrors>({
  password: '',
  confirmPassword: '',
});
const isLoadingChangePasswordButton = ref(false);
// [END] Variables

// [START] Computed
const isValidate = computed((): boolean => {
  return validateForm();
});

const isChangePasswordButtonDisabled = computed((): boolean => {
  return !isValidate.value;
});
// [END] Computed

// [START] Methods
const validateForm = (): boolean => {
  const minPasswordLength = 8;

  const isPasswordLengthValid = (password: string): boolean => password.length >= minPasswordLength;

  const doPasswordsMatch = (password: string, confirmPassword: string): boolean => password === confirmPassword;

  if (!form.password || !isPasswordLengthValid(form.password)) {
    errors.password = t('password_validation');
  } else {
    errors.password = '';
  }

  if (!form.confirmPassword || !doPasswordsMatch(form.password, form.confirmPassword)) {
    errors.confirmPassword = t('password_validation_error');
  } else {
    errors.confirmPassword = '';
  }

  const isFormValid = !errors.password && !errors.confirmPassword;

  return isFormValid;
};

const handleChangePassword = async (): Promise<void> => {
  if (isChangePasswordButtonDisabled.value) return;
  isLoadingChangePasswordButton.value = true;
  try {
    const paramData = {
      newPassword: form.password,
    };
    const result = await changePassword(paramData);

    const { isSucceed } = result;
    if (isSucceed) {
      createPush({
        type: 'success',
        message: t('password_change_success'),
        duration: 3000,
      });
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: t('error'),
      duration: 3000,
    });
  } finally {
    isLoadingChangePasswordButton.value = false;
  }
};
// [END] Methods
</script>
