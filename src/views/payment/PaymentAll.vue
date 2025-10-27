<template>
  <sm-loader v-if="pageLoading"></sm-loader>
  <div
    v-else
    class="payment_of_all_personal_accounts"
  >
    <sm-breadcrumbs
      :items="breadcrumbs"
      class="payment_of_all_personal_accounts__breadcrumbs"
    ></sm-breadcrumbs>
    <h2 class="payment_of_all_personal_accounts__header">
      {{ t('payment_of_all_personal_accounts') }}
    </h2>

    <template v-if="isPaymentContent">
      <div class="payment_of_all_personal_accounts__paymen-info">
        <the-number-input
          v-model="form.Sum"
          :label="t('amount_due')"
          :hint="t('you_can_pay_a_portion_of_the_amount')"
          :options="{ ...currencyNumberInputOptions, readOnly: true }"
          parse-number
        ></the-number-input>
        <the-number-input
          v-if="config.useSeparatedFinePayment"
          :model-value="form.SumFine"
          :label="t('sum_fine')"
          :hint="t('late_fee')"
          :options="{ ...currencyNumberInputOptions, readOnly: true }"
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
          v-if="form.PaymentSystem === 'Tinkoff'"
          v-model="form.AllowCardSaving"
          :label="t('save_bank_card_details')"
        ></the-checkbox>
      </div>
      <div class="payment_of_all_personal_accounts__controls">
        <sm-button
          :disabled="payButtonIsDisabled"
          :loading="payButtonIsLoading"
          @click="pay()"
          type="primary"
          class="payment_of_all_personal_accounts__pay-btn"
        >{{ t('pay', [totalSum]) }}</sm-button>
      </div>
    </template>

    <sm-no-data
      v-else
      :title="t('no_personal_accounts_for_payment')"
      :text="t('no_personal_accounts_for_payment_detailed')"
    >
      <template #icon>
        <empty-folder></empty-folder>
      </template>
      <template #default><sm-button
          type="primary"
          class="payment_of_all_personal_accounts__go-to-profile-btn"
        ><router-link :to="{ name: 'Profile' }">{{
    t('connect_personal_account')
            }}</router-link>
        </sm-button></template></sm-no-data>
  </div>
</template>
<i18n src="./messages.json"></i18n>

<script
  lang="ts"
  setup
>
import { ref, reactive, computed, inject } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';

import type { INotificationsPlugin } from '@/plugins/notifications/@types';
import type {
  IGetPayLinkPayload,
  IGetPayLinkResponse,
  IPaymentSystem,
} from '@/@types/api/payOnline';
import type { IAccountingInfo } from '@/@types/api/accounting';
import type { IAppSetting } from '@/@types/config';
import { IAutoNumbericOptions, ISelectOption } from '@/@types/components/ui/forms';
import './style.scss';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import TheNumberInput from '@/components/ui/form/SmNumberInput/SmNumberInput.vue';
import TheCheckbox from '@/components/ui/form/TheCheckbox/TheCheckbox.vue';
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import EmptyFolder from '@/components/illustrations/EmptyFolder.vue';
// Declare
interface IPaymentSystemForOptions extends IPaymentSystem, ISelectOption { }

const $router = useRouter();
const $store = useStore();
const $bus: any = inject('bus');

const { t } = useI18n();
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

const pageLoading = ref(false);
const payButtonIsLoading = ref(false);
const hideComissionInfo = ref(false);
const commission = ref(0);
const paymentSystems = ref<IPaymentSystemForOptions[]>([]);
const form = reactive<IGetPayLinkPayload>({
  accountID: null,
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
});

const breadcrumbs = computed(() => [
  { text: t('payment'), route: { name: 'Payment' } },
  {
    text: t('payment_of_all_personal_accounts'),
  },
]);

const isPaymentContent = computed((): boolean => !!activeAccounts.value.length);

const accounts = computed<IAccountingInfo[]>(() => {
  return $store.state.accounting.info?.Data || [];
});

const activeAccounts = computed(() =>
  accounts.value.filter((account) => !account.IsClosed),
);

const config = computed<IAppSetting>(() => {
  return $store.state.config.appSettings as IAppSetting;
});

const canPayForAllAccounts = computed((): boolean => {
  const canPay = $store.state.accounting.info?.CanPayForAllAccounts;
  const shouldShowButton = config.value.showButtonPayAll;
  
  return canPay && shouldShowButton;  
});

const totalSum = computed(() => {
  let currentSum = config.value.useSeparatedFinePayment
    ? form.Sum + form.SumFine
    : form.Sum;

  console.log('currentSum:', currentSum);

  if (!hideComissionInfo.value && commission.value > 0) {
    currentSum += commission.value;
  }

  if (currentSum < 0) return 0;
  else if (currentSum % 1 !== 0) return Math.round(currentSum * 100) / 100;
  else return currentSum;
});

const payButtonIsDisabled = computed(() => {
  if (!totalSum.value) return true;

  return false;
});

initPage();

async function initPage() {
  pageLoading.value = true;
  if (!accounts.value) {
    await new Promise((resolve) =>
      $bus.on('accountingInfoIsLoaded', () => resolve(true)),
    );
  }

  if (!canPayForAllAccounts.value) $router.replace({ name: 'NotFound' });

  await setInitForm();

  pageLoading.value = false;
}

async function setInitForm() {
  console.log('--- setInitForm ---');
  const { useSeparatedFinePayment } = config.value;
  const accounts = activeAccounts.value;

  console.log('accounts:', accounts);

  if (accounts.length === 0) {
    createPush({
      type: 'error',
      message: t('no_personal_accounts'),
      duration: 5000,
    });

    $router.push({ name: 'Profile' });
    return;
  }

  form.SumFine = 0;
  form.Sum = 0;
  commission.value = 0;

  accounts.forEach((account) => {
    const sumFine = getNonNegativeNumber(account.SumFine);
    const comission = getNonNegativeNumber(account.Comission);
    const sum = getNonNegativeNumber(account.Sum);

    form.SumFine += sumFine;
    commission.value += comission;

    const shouldProcessFinePayment = useSeparatedFinePayment && sumFine !== 0;

    if (shouldProcessFinePayment) {
      form.Sum += parseFloat((sum - sumFine).toFixed(2));
    } else {
      form.Sum += sum;
    }
  });

  const totalSum = form.Sum + (useSeparatedFinePayment ? form.SumFine : 0);

  try {
    const { Comission } = await $store.dispatch('accounting/fetchSumWithComission', totalSum);

    commission.value = Math.max(Comission, 0);
  } catch (error) {
    console.error('Error fetching commission:', error);
  }

  await initPaymentSystem();
}

async function initPaymentSystem() {
  try {
    const systems = await $store.dispatch('payOnline/getPaymentSystemsList') as IPaymentSystem[];

    paymentSystems.value = systems.map(({ name, displayName, ...rest }) => ({
      ...rest,
      name,
      displayName,
      value: name,
      title: displayName || name,
    }));

    const newValue = paymentSystems.value.length > 0 ? paymentSystems.value[0].value : null;
    const isCorrectNewValue = !!newValue && typeof newValue === 'string';

    if (isCorrectNewValue) {
      form.PaymentSystem = newValue;
    }
  } catch (error) {
    console.error('Failed to initialize payment systems:', error);
  }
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
  }
}

function getNonNegativeNumber(num: number) {
  return num < 0 ? 0 : num;
}
</script>
