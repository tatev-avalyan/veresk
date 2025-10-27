<template>
  <sm-loader v-if="isLoadingPage" />
  <template v-else>
    <sm-breadcrumbs :items="breadcrumbs" />
    <section class="new-user">
      <sm-page-header :title="t('breadcrumbs.new_user')" />
      <form @submit.prevent>
        <div class="page-block">
          <h2 class="page-block__title">{{ t('new_user_info') }}</h2>
          <div class="page-block-row">
            <sm-input
              v-model="form.name"
              :label="t('new_user_name')"
              :hint="t('new_user_name_hint')"
            />
          </div>
          <div class="page-block-row">
            <sm-input
              v-model="form.phone"
              type="phone"
              :label="t('new_user_phone')"
              :error="errors.phone"
            />
          </div>
        </div>

        <div
          class="page-block"
          @submit.prevent
        >
          <h2 class="page-block__title">{{ t('personal_accounts') }}</h2>
          <div class="page-block-row">
            <div class="page-block__text">
              <p>{{ t('new_user_personal_accounts') }}</p>
            </div>
          </div>
          <ul class="cards-list">
            <li
              v-for="item in accountListProcessed"
              :key="item.id"
              class="cards-list__item"
            >
              <sm-pay-ident-card
                :item="item"
                :show-payment-button="false"
                @checkCard="handleCheckItem"
              />
            </li>
          </ul>
        </div>

        <div class="page-block">
          <h2 class="page-block__title">
            {{ t('new_user_available_app_sections') }}
          </h2>

          <div class="page-block-row">
            <div class="page-block__column new-user-sections">
              <div class="page-block__text new-user-sections__text">
                <p>{{ t('new_user_available_app_sections_hint') }}</p>
              </div>
              <div class="new-user-sections__checkboxes">
                <the-checkbox
                  v-model="form.accessToPayments"
                  :label="t('new_user_payment')"
                  size="big"
                  class="page-block__checkbox"
                />
                <the-checkbox
                  v-model="form.accessToRequests"
                  :label="t('new_user_requests')"
                  size="big"
                  class="page-block__checkbox"
                />
                <the-checkbox
                  v-model="form.accessToMeters"
                  :label="t('new_user_meter_values')"
                  size="big"
                  class="page-block__checkbox"
                />
              </div>
            </div>
          </div>
        </div>

        <sm-button
          nativeType="submit"
          type="primary"
          class="page-block-primary-button"
          :loading="isLoadingAddNewUser"
          :disabled="isDisabledButton"
          @click="handleAddNewUser"
        >{{ t('new_user_porovide_access') }}</sm-button>
      </form>
    </section>
  </template>
</template>
<i18n src="@/views/profile/messages.json"></i18n>
<script lang="ts" setup>
import '@/views/profile/style.scss';
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types';

import { RouteRecordRaw } from 'vue-router';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

import { ref, reactive, computed, watch, inject } from 'vue';
import { formatPhone } from '@/utils/formatPhone';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmPayIdentCard from '@/components/common/SmPayIdentCard/SmPayIdentCard.vue';
import TheCheckbox from '@/components/ui/form/TheCheckbox/TheCheckbox.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';

const { createPush } = inject('notifications-plugin') as INotificationsPlugin;
import { useUser } from '@/composables/useUser';
import { useI18n } from 'vue-i18n';

const { addGuestMobileUser } = useUser();
const { t } = useI18n();
// [START] Types and interfaces
interface IBreadcrumbsItem {
  text: string;
  route?: RouteRecordRaw;
}

type Id = string;
type IsChecked = boolean;

interface IForm {
  name: string;
  phone: string;
  accessToMeters: boolean;
  accessToRequests: boolean;
  accessToPayments: boolean;
  accountIds: Array<string>;
}

interface IAccountsListItem {
  title: string;
  ident: string;
  cost: number;
  date: string;
  address: string;
  organization: string;
  id: Id;
}

interface IAccountsListItemProcessed extends IAccountsListItem {
  isChecked: IsChecked;
}

type IAccountsList = IAccountsListItemProcessed[] | [];

interface IErrors {
  phone: string;
}
// [END] Types and interfaces

// [START] Variables
const store = useStore();
const router = useRouter();
const breadcrumbs = ref<IBreadcrumbsItem[]>([
  {
    text: t('breadcrumbs.profile'),
    route: { name: 'Profile' } as RouteRecordRaw,
  },
  {
    text: t('breadcrumbs.rights_management'),
    route: { name: 'RightsManagement' } as RouteRecordRaw,
  },
  {
    text: t('breadcrumbs.new_user'),
  },
]);
const form = reactive<IForm>({
  name: '',
  phone: '',
  accessToMeters: false,
  accessToRequests: false,
  accessToPayments: false,
  accountIds: [],
});
const errors = reactive<IErrors>({
  phone: '',
});
const isLoadingPage = ref<boolean>(false);
const accountListProcessed = ref<IAccountsList>([]);
const isLoadingAddNewUser = ref<boolean>(false);

// [END] Variables

// [START] Computed
const accountsList = computed(() => {
  return store.getters['profile/getAccountsList'];
});

const isDisabledButton = computed((): boolean => {
  if (!form.phone) return true;
  return false;
});
// [END] Computed

// [START] Watch
watch(accountsList, () => {
  accountListProcessed.value = accountsList.value;
});

watch(
  () => form.phone,
  () => {
    if (form.phone.length === 11) errors.phone = '';
  },
);
// [END] Watch

// [START] Methods
const testPhone = (): boolean => {
  return form.phone.length < 11;
};

const validateFields = (): void => {
  if (testPhone()) errors.phone = t('new_user_error_phone');
};

const getAccountingInfo = async () => {
  try {
    isLoadingPage.value = true;
    await store.dispatch('profile/getAccountingInfo');
  } catch (error) {
    createPush({
      type: 'error',
      message: t('error'),
      duration: 3000,
    });
  } finally {
    isLoadingPage.value = false;
  }
};

getAccountingInfo();

const handleCheckItem = (checkItem: {
  value: boolean;
  ident: string;
}): void => {
  accountListProcessed.value = accountListProcessed.value.map(
    (item: IAccountsListItemProcessed) => {
      if (item.ident !== checkItem.ident) return item;
      return {
        ...item,
        isChecked: checkItem.value,
      };
    },
  );
};

const handleAddNewUser = async () => {
  validateFields();
  if (Object.values(errors).some((value) => value)) return;

  try {
    isLoadingAddNewUser.value = true;

    const accountIds = accountListProcessed.value
      .filter((item) => item.isChecked)
      .map((item) => item.ident);

    const formData = {
      ...form,
      accountIds,
    };

    const result = await addGuestMobileUser(formData);

    const { isSucceed, error } = result;

    if (error) throw error;

    if (isSucceed) {
      const message = `${t('new_user_delegate_success')} ${formatPhone(
        form.phone,
      )}`;

      createPush({
        type: 'success',
        message,
        duration: 1500,
      });

      setTimeout(() => {
        router.push({ name: 'RightsManagement' });
      }, 1600);
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: t('new_user_delegate_error'),
      duration: 3000,
    });
  } finally {
    isLoadingAddNewUser.value = false;
  }
};
// [END] Methods
</script>
