<template>
  <sm-loader v-if="isLoadingPage" />

  <template v-else>
    <sm-breadcrumbs :items="breadcrumbs" />
    <section class="personal-info">
      <sm-page-header :title="t('personal_title')" />

      <form
        class="page-block"
        @submit.prevent="handleUpdateProfile"
      >
        <div class="page-block-rows">
          <div class="page-block-row">
            <sm-input
              v-model="form.lastName"
              :label="t('last_name')"
              show-cancel
            />
          </div>
          <div class="page-block-row">
            <sm-input
              v-model="form.firstName"
              :label="t('first_name')"
              showCancel
              :error="errors.firstName"
            />
          </div>
          <div class="page-block-row">
            <sm-input
              v-model="form.secondName"
              :label="t('second_name')"
              show-cancel
            />
          </div>
          <div class="page-block-row">
            <sm-input
              :modelValue="form.birthday"
              @input="handleInput"
              :label="t('birthday')"
              showCancel
              v-maska:[mask]
            />
          </div>
          <div class="page-block-row">
            <sm-input
              v-model="form.email"
              label="Email"
              showCancel
              :error="errors.email"
            />
          </div>
        </div>

        <div class="page-block-row">
          <div class="personal-info__buttons">
            <sm-button
              nativeType="submit"
              type="primary"
              class="personal-info__button page-block-primary-button"
              :loading="isLoadingSaveSettings"
              :disabled="isDisabledSaveSettingsButton"
            >{{ t('save_settings') }}</sm-button>

            <sm-text-button
              type="error"
              class="personal-info__button personal-info__button--delete"
              @click="handleShowDeleteUserModal"
            >{{ t('delete_profile') }}</sm-text-button>
          </div>
        </div>
      </form>

      <sm-modal
        v-model="showDeleteUserModal"
        :title="t('profile_deleting')"
        class="modal-delete"
      >
        <template #body>
          <p>
            {{ t('profile_deleting_warning_1') }}
          </p>
          <p>
            {{ profileDeletingWarning2 }}
          </p>
        </template>
        <template #footer>
          <div class="modal-delete-action">
            <sm-button
              type="error"
              class="modal-delete-action__button"
              :loading="isLoadingDeleteUser"
              @click="handleDeleteUser"
            >{{ t('delete_profile_anyway') }}</sm-button>
          </div>
        </template>
      </sm-modal>
    </section>
  </template>
</template>
<i18n src="@/views/profile/messages.json"></i18n>
<script lang="ts" setup>
import { IAppSetting } from '@/@types/config';
import { RouteRecordRaw } from 'vue-router';
// import { vMaska } from 'maska';
import { vMaska } from 'maska';


import { ref, reactive, inject, computed, watch, nextTick } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useUser } from '@/composables/useUser';
import { useI18n } from 'vue-i18n';
import { useConfig } from '@/composables/config';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmModal from '@/components/ui/SmModal/SmModal.vue';

import '@/views/profile/style.scss';

const { updateProfile, deleteMobileUser } = useUser();
const { t } = useI18n();
const { getAppSettings } = useConfig();
const appSettings: IAppSetting = getAppSettings();
const { createPush }: any = inject('notifications-plugin');

// [START] Types and interfaces
interface IForm {
  lastName: string;
  firstName: string;
  secondName: string;
  birthday: string;
  email: string;
}

interface IErrors {
  firstName: string;
  email: string;
}

interface IBreadcrumbsItem {
  text: string;
  route?: RouteRecordRaw;
}
// [END] Types and interfaces

// [START] Variables
const store = useStore();
const router = useRouter();
const isLoadingPage = ref<boolean>(false);
const isLoadingSaveSettings = ref<boolean>(false);
const form = reactive<IForm>({
  lastName: '',
  firstName: '',
  secondName: '',
  birthday: '',
  email: '',
});
const errors = reactive<IErrors>({
  firstName: '',
  email: '',
});
const breadcrumbs = ref<IBreadcrumbsItem[]>([
  {
    text: t('breadcrumbs.profile'),
    route: { name: 'Profile' } as RouteRecordRaw,
  },
  {
    text: t('breadcrumbs.personal_info'),
  },
]);
const showDeleteUserModal = ref<boolean>(false);
const isLoadingDeleteUser = ref<boolean>(false);
let initialForm = reactive<IForm | any>({});
// [END] Variables

// [START] Computed
const isDisabledSaveSettingsButton = computed((): boolean => {
  return JSON.stringify(initialForm) === JSON.stringify(form);
});

const user = computed(() => {
  return store.getters['user/getUser'];
});

const userLastName = computed((): string => {
  return user.value?.fio ? user.value.fio.split(' ').slice(0, 1).join() : '';
});

const userFirstName = computed((): string => {
  return user.value?.fio ? user.value.fio.split(' ').slice(1, 2).join() : '';
});

const userSecondName = computed((): string => {
  return user.value?.fio ? user.value.fio.split(' ').slice(2, 3).join() : '';
});

const organizationName = computed((): string => appSettings.main_name || '');

const profileDeletingWarning2 = computed(
  (): string =>
    t('profile_deleting_warning_2_start') +
    organizationName.value +
    t('profile_deleting_warning_2_end'),
);

const mask = computed(() => ({
  mask: '##.##.####'
}))
// [END] Computed

// [START] Watch
watch(
  () => form.email,
  () => {
    if (testEmail()) errors.email = '';
  },
);

watch(
  () => form.firstName,
  (val) => {
    if (val) errors.firstName = '';
  },
);
// [END] Watch

// [START] Methods
const setInitialForm = (): void => {
  const userEmail = user.value?.email ? user.value.email : '';

  form.lastName = userLastName.value;
  form.firstName = userFirstName.value;
  form.secondName = userSecondName.value;
  form.email = userEmail;
  form.birthday = user.value?.birthday;

  initialForm = JSON.parse(JSON.stringify(form));
};

setInitialForm();

const testEmail = (): boolean => {
  /* eslint-disable */
  const regexp = new RegExp(
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  );
  /* eslint-enable */
  return regexp.test(form.email);
};

const validateFields = (): void => {
  const { firstName } = form;

  if (!firstName) errors.firstName = t('error_firstname');

  if (form.email && !testEmail()) errors.email = t('wrong_format_email');

  if (user.value?.onlyElectronicBills && !form.email)
    errors.email = t('error_email');
};

const handleUpdateProfile = async () => {
  validateFields();
  if (Object.values(errors).some((value) => value)) return;

  try {
    isLoadingSaveSettings.value = true;

    const { email, birthday } = form;
    const fio = `${form.lastName} ${form.firstName} ${form.secondName}`.trim();

    const formData = {
      fio: fio,
      email,
      birthday,
    };
    const result = await updateProfile(formData);

    const { isSucceed } = result;

    if (isSucceed) {
      createPush({
        type: 'success',
        message: t('success_update_message'),
        duration: 3000,
      });

      const userData = {
        ...user.value,
        ...formData,
      };

      store.dispatch('user/setUser', userData)
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: t('error'),
      duration: 3000,
    });
  } finally {
    isLoadingSaveSettings.value = false;
  }
};

const handleShowDeleteUserModal = (): void => {
  showDeleteUserModal.value = true;
};

const handleDeleteUser = async () => {
  try {
    isLoadingDeleteUser.value = true;

    const result = await deleteMobileUser();

    const { isSucceed } = result;

    if (isSucceed) {
      showDeleteUserModal.value = false;
      createPush({
        type: 'success',
        message: t('success_delete_profile_message'),
        duration: 1500,
      });

      store.dispatch('auth/logout');

      setTimeout(() => {
        router.push({ name: 'Login' });
      }, 1500);
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: error,
      duration: 3000,
    });
  } finally {
    showDeleteUserModal.value = false;
    isLoadingDeleteUser.value = false;
  }
};

const handleInput = (e: Event) => {
  const element = e.target as HTMLInputElement;
  form.birthday = element.value;
  let selectionStart = element.selectionStart;

  nextTick(() => {
    if (selectionStart === 3 || selectionStart === 6) {
      selectionStart += 1;
    }

    element.setSelectionRange(selectionStart, selectionStart);
  });
}
// [END] Methods
</script>
