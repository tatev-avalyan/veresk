<template>
  <sm-loader v-if="pageLoading"></sm-loader>
  <div
    v-else
    class="payment-of-personal-account"
  >
    <sm-breadcrumbs
      :items="breadcrumbs"
      class="payment-of-personal-account__breadcrumbs"
    ></sm-breadcrumbs>
    <h2 class="payment-of-personal-account__header">
      {{ t('payment_of_personal_account') }}
    </h2>
    <div
      v-if="currentAccount"
      class="payment-of-personal-account__paymen-info"
    >
      <account-item
        :title="currentAccount.CustomAccountTypeName || currentAccount.AccountType"
        :number="currentAccount.Ident"
        :sum="currentAccount.Sum"
        :date="currentAccount.DebtActualDate"
        :address="currentAccount.Address || ''"
        :company="currentAccount.CompanyName"
        class="payment-of-personal-account__accoun-item"
      ></account-item>
      <the-number-input
        v-model="form.Sum"
        :label="t('amount_due')"
        :hint="t('you_can_pay_a_portion_of_the_amount')"
        :options="currencyNumberInputOptions"
        parse-number
      ></the-number-input>
      <the-number-input
        v-if="config.useSeparatedFinePayment"
        v-model="form.SumFine"
        :label="t('sum_fine')"
        :hint="t('late_fee')"
        :options="currencyNumberInputOptions"
        parse-number
      ></the-number-input>
      <the-number-input
        v-if="!hideComissionInfo"
        :model-value="commission"
        :label="t('commission')"
        :options="{ ...currencyNumberInputOptions, readOnly: true }"
        parse-number
      ></the-number-input>
      <the-checkbox
        v-if="insuranceSum > 0"
        v-model="form.PayInsurance"
        :label="t('include_a_insurance', [insuranceSum])"
      ></the-checkbox>
      <the-checkbox
        v-if="form.PaymentSystem === 'Tinkoff'"
        v-model="form.AllowCardSaving"
        :label="t('save_bank_card_details')"
      ></the-checkbox>
    </div>
    <div class="payment-of-personal-account__controls">
      <sm-button
        :disabled="payButtonIsDisabled"
        :loading="payButtonIsLoading"
        @click="pay()"
        type="primary"
        class="payment-of-personal-account__pay-btn"
      >{{ t('pay', [totalSum]) }}</sm-button>
    </div>
  </div>
</template>

<i18n src="./messages.json"></i18n>

<script
  lang="ts"
  setup
>
// Modules
import { ref, reactive, computed, watch, inject, onMounted } from 'vue';
import { debounce } from 'lodash';

// Composables
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';

// Types
import { INotificationsPlugin } from '@/plugins/notifications/@types';
import {
  IGetPayLinkPayload,
  IGetPayLinkResponse,
  IPaymentSystem,
} from '@/@types/api/payOnline';
import { IAccountingInfo } from '@/@types/api/accounting';
import { IAppSetting } from '@/@types/config';
import { IAutoNumbericOptions, ISelectOption } from '@/@types/components/ui/forms';

// Components
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import TheNumberInput from '@/components/ui/form/SmNumberInput/SmNumberInput.vue';
import TheCheckbox from '@/components/ui/form/TheCheckbox/TheCheckbox.vue';
import AccountItem from './AccountItem.vue';

// Styles
import './style.scss';

// Declare
interface IPaymentSystemForOptions extends IPaymentSystem, ISelectOption { }

const $route = useRoute();
const $router = useRouter();
const $store = useStore();
const $bus: any = inject('bus');

const { t } = useI18n();
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

const pageLoading = ref<boolean>(false);
const payButtonIsLoading = ref<boolean>(false);
const currentAccount = ref<IAccountingInfo | null>(null);
const hideComissionInfo = ref<boolean>(false);
const commission = ref(0);
const insuranceSum = ref(0);
const paymentSystems = ref<IPaymentSystemForOptions[]>([]);
const form = reactive<IGetPayLinkPayload>({
  accountID: undefined,
  Sum: 0,
  SumFine: 0,
  PaymentSystem: null,
  AllowCardSaving: false,
  PayAll: false,
  PayInsurance: false,
  FailUrl: location.origin + '/payment?paymentSuccess',
  SuccessUrl: location.origin + '/payment?paymentFail',
});
const currencyNumberInputOptions = reactive<IAutoNumbericOptions>({
  alwaysAllowDecimalCharacter: true,
  allowDecimalPadding: false,
  caretPositionOnFocus: 'end',
  currencySymbol: ' ₽',
  currencySymbolPlacement: 's',
  decimalCharacterAlternative: ',',
  digitGroupSeparator: ' ',
  emptyInputBehavior: '0',
  watchExternalChanges: true,
  minimumValue: '0',
});

const onChangeSum = debounce(() => setCommisionInfo(), 500);

const breadcrumbs = computed(() => [
  { text: t('payment'), route: { name: 'Payment' } },
  {
    text: `${t('personal_account')}: ${currentAccount.value?.Ident}`,
  },
]);

const accounts = computed<IAccountingInfo[]>(() => {
  return $store.state.accounting.info?.Data || [];
});

const config = computed<IAppSetting>(() => {
  return $store.state.config.appSettings as IAppSetting;
});

const totalSum = computed(() => {
  let currentSum = config.value.useSeparatedFinePayment
    ? form.Sum + form.SumFine
    : form.Sum;

  if (form.PayInsurance) currentSum += insuranceSum.value;
  if (!hideComissionInfo.value && commission.value > 0) {
    currentSum += commission.value;
  }

  if (currentSum < 0) return 0;
  else if (currentSum % 1 !== 0) return Math.round(currentSum * 100) / 100;
  else return currentSum;
});

const payButtonIsDisabled = computed(() => {
  if (!totalSum.value || totalSum.value < 0 || !form.PaymentSystem) return true;

  return false;
});

watch(
  () => form.Sum,
  () => {
    if (pageLoading.value) return;

    onChangeSum();
  },
);

initPage();

async function initPage() {
  pageLoading.value = true;
  const accountId = +$route.params?.id;
  const accountingInfo = $store.state.accounting.info;

  if (!accountId) $router.replace({ name: 'NotFound' });

  if (!accountingInfo) {
    await new Promise((resolve) =>
      $bus.on('accountingInfoIsLoaded', () => resolve(true)),
    );
  }

  currentAccount.value =
    accounts.value.find((account) => account.AccountID === accountId) || null;

  if (!currentAccount.value) $router.replace({ name: 'NotFound' });

  await setInitForm();

  pageLoading.value = false;
}

const setPageTitle = () => {
  document.title = document.title.replace(/_ident_/, `${currentAccount.value?.Ident}`);
}

async function setInitForm() {
  if (!currentAccount.value) return;

  const { AccountID, SumFine, Comission, InsuranceSum, Sum } =
    currentAccount.value;
  const { useSeparatedFinePayment } = config.value;

  form.accountID = AccountID;
  form.SumFine = getNonNegativeNumber(SumFine);
  commission.value = getNonNegativeNumber(Comission);
  insuranceSum.value = getNonNegativeNumber(InsuranceSum);

  if (useSeparatedFinePayment && form.SumFine !== 0) {
    const currentSum = parseFloat((Sum - form.SumFine).toFixed(2));
    form.Sum = getNonNegativeNumber(currentSum);
  } else form.Sum = getNonNegativeNumber(Sum);

  await initPaymentStyslem();
  await setCommisionInfo();
}

async function initPaymentStyslem() {
  if (!currentAccount.value) return;

  paymentSystems.value = (
    (await $store.dispatch(
      'payOnline/getPaymentSystemsList',
    )) as IPaymentSystem[]
  ).map((paymentSystem) => {
    return {
      ...paymentSystem,
      value: paymentSystem.name,
      title: paymentSystem.displayName || paymentSystem.name,
    };
  });

  if (paymentSystems.value.length) {
    form.PaymentSystem = paymentSystems.value[0].value as string;
  }
}

async function setCommisionInfo() {
  if (!form.accountID) return;

  const sum = config.value.useSeparatedFinePayment
    ? form.Sum + form.SumFine
    : form.Sum;

  const {
    HideComissionInfo,
    Comission
  } = await $store.dispatch(
    'accounting/fetchSumWithComission',
    sum,
  );

  hideComissionInfo.value = HideComissionInfo;

  commission.value = getNonNegativeNumber(Comission);
}

async function pay() {
  if (payButtonIsDisabled.value) return;

  try {
    payButtonIsLoading.value = true;

    const { payLink } = (await $store.dispatch(
      'payOnline/getPayLink',
      form,
    )) as IGetPayLinkResponse;

    window.location.replace(payLink);
  } catch (error) {
    if (!(error instanceof Error)) return;

    createPush({
      type: 'error',
      message: error.message,
      duration: 1500,
    });
  } finally {
    payButtonIsLoading.value = false;
  }
}

function getNonNegativeNumber(num: number) {
  return num < 0 ? 0 : num;
}

onMounted(() => {
  setPageTitle();
})
</script>
