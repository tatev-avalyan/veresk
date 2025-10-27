<!-- 
  TODO: Переработать сайдбар так, чтобы его можно было подключить на главной странице
  Раньше предполагалось подключать его на странице, но позже это изменитьлось
  Поэтому эленменты сайдбара подключаются на главной для мобильной версии сайте
  Нужно изменить это так, чтобы подключались не элементы сайдбара, а сам сайдбар, и удалить лишнюю логику 
-->

<template>
  <div class="sidebar">
    <div class="sidebar__header">
      <div class="sidebar__logo">
        <img
          :src="appLogo"
          :alt="organizationName"
        />
      </div>
    </div>

    <div class="sidebar__body">
      <!-- TODO: Прелоадер -->
      <p v-if="isLoading">Загрузка...</p>

      <template v-else>
        <sm-payment-card
          v-if="accounts"
          :cost="totalCost"
          :comission="comission"
          :count="filteredAccounts.length"
          :can-pay-for-all-accounts="canPayForAllAccounts"
        />

        <sm-meters-card
          v-if="pendingMeters.length"
          :count="pendingMeters.length"
        />

        <sm-requests-card v-if="accounts.length" />

        <template v-if="expiredVerificationMeters.length">
          <sm-alert
            v-for="(item, i) in expiredVerificationMeters"
            :key="`expired-meter-${i}`"
            :title="t('title')"
            type="info"
            :footer-button-text="t('buttons.confirm')"
            @footer-click="handleShowVerificationModal(item)"
          >
            {{ t('message', [item.Resource, item.Address]) }}
            <br /><br />
            {{ t('ident', [item.Ident]) }}
            <br />
            {{ t('meter_number', [item.FactoryNumber]) }}
          </sm-alert>
        </template>

        <sm-modal
          class="modal-order"
          v-model="showVerificationModal"
          :title="t('title_modal')"
        >
          <template #body>
            <p>
              {{ t('message', [meterItem?.Resource, meterItem?.Address]) }}
              <br /><br />
              {{ t('verification_info') }}
            </p>
          </template>
          <template #footer>
            <div class="modal-order-action">
              <sm-button
                type="error"
                class="modal-order-action__button button-cancel"
                :loading="isLoadingVerification"
                @click="handleHideVerificationModal"
              >
              {{ t('buttons.cancel') }}
            </sm-button>
            <sm-button
                type="primary"
                class="modal-order-action__button"
                :loading="isLoadingVerification"
                @click="handleVerification"
              >
              {{ t('buttons.confirm') }}
            </sm-button>
            </div>
          </template>
        </sm-modal>
      </template>
    </div>
  </div>
</template>

<i18n src="@/layouts/SmSidebar/messages.json"></i18n>

<script
  lang="ts"
  setup
>
import { IAccountingInfo } from '@/@types/api/accounting';
import { IMeterInfo } from '@/@types/api/meters';
import { IAppSetting } from '@/@types/config';

import { ref, computed, watch, inject } from 'vue';

import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useAccounting } from '@/composables/accounting';
import { useI18n } from 'vue-i18n';
import { useConfig } from '@/composables/config';

import SmPaymentCard from '@/components/common/SmPaymentCard/SmPaymentCard.vue';
import SmMetersCard from '@/components/common/SmMetersCard/SmMetersCard.vue';
import SmRequestsCard from '@/components/common/SmRequestsCard/SmRequestsCard.vue';
import SmAlert from '@/components/ui/SmAlert/SmAlert.vue';
import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import '@/layouts/SmSidebar/style.scss';

// Global methods

const store = useStore();
const router = useRouter();
const $accounting = useAccounting();
const { t } = useI18n();
const { getAppSettings } = useConfig();
const notifications: any = inject('notifications-plugin');

// Data

const totalCost = ref<number>(0);
const comission = ref<number>(0);
const isLoading = ref<boolean>(true);
const showVerificationModal = ref<boolean>(false);
const isLoadingVerification = ref<boolean>(false);
const meterItem = ref<IMeterInfo>();
const appSettings: IAppSetting = getAppSettings();


// Computed

const canPayForAllAccounts = computed((): boolean => {
  const canPay = store.state.accounting.info?.CanPayForAllAccounts;
  const shouldShowButton = appSettings.showButtonPayAll;
  
  return canPay && shouldShowButton;  
});

const accounts = computed(
  (): IAccountingInfo[] => store.state.accounting.info?.Data || [],
);

const filteredAccounts = computed(() => {
  const activeAccounts = accounts.value.filter((account) => !account.IsClosed);

  return activeAccounts;
});


const pendingMeters = computed(
  (): IMeterInfo[] => store.getters['meters/getPendingMeters'] || [],
);

const expiredVerificationMeters = computed(
  (): IMeterInfo[] =>
    store.getters['meters/getExpiredVerificationMeters'] || [],
);

const appLogo = computed((): string => appSettings.appIconFile || '');

const organizationName = computed((): string => appSettings.main_name || '');

// [START] Methods
const getNonNegativeNumber = (num: number) => {
  return num < 0 ? 0 : num;
};

const getTotalCost = () => {
  const { useSeparatedFinePayment } = appSettings;
  const accounts = filteredAccounts.value;
  let sum = 0;
  let sumFine = 0;

  for (let i = 0; i < accounts.length; i++) {
    const { SumFine, Sum } = accounts[i];

    sumFine += getNonNegativeNumber(SumFine);

    if (useSeparatedFinePayment && SumFine !== 0) {
      const currentSumFine = getNonNegativeNumber(SumFine);
      const currentSum = getNonNegativeNumber(Sum);

      sum += parseFloat((currentSum - currentSumFine).toFixed(2));
    } else sum += getNonNegativeNumber(Sum);
  }

  const requestSum = useSeparatedFinePayment ? sum + sumFine : sum;

  $accounting.fetchSumWithComission(requestSum).then((result) => {
    totalCost.value = getNonNegativeNumber(result.TotalSum);
    comission.value = getNonNegativeNumber(result.Comission);
  });
};

const fetchAccountingInfo = async () => {
  try {
    await store.dispatch('accounting/fetchInfo');
  } catch (error) {
    throw Error(`Ошибка получения списка лицевых счетов: ${error}`);
  } finally {
    isLoading.value = false;
  }
}

const handleShowVerificationModal = (item: IMeterInfo): void => {
  meterItem.value = item;
  showVerificationModal.value = true;
};

const handleHideVerificationModal = () => {
  showVerificationModal.value = false;
}

const handleVerification = async () => {
  isLoadingVerification.value = true;

  try {
  
    const { isSucceed, error, id } = await store.dispatch("meters/createRequestOnMeterRecheck", meterItem.value?.ID);

    if (isSucceed) {
      router.push({
        name: 'RequestDetail',
        params: { id }
      })

      return;
    }

    notifications
      .createPush({
        type: 'error',
        message: error,
        duration: 3000,
      });
  } catch (error) {
    throw Error(`Ошибка создания заявки: ${error}`);
  } finally {
    isLoadingVerification.value = false;
    showVerificationModal.value = false;
  }
};

const initPage = async () => {
  fetchAccountingInfo();
  getTotalCost();
}
// [END] Methods

// Watchers
watch(
  () => accounts,
  (): void => {
    getTotalCost();
  },
  { deep: true }
)

// Created
initPage();
</script>
