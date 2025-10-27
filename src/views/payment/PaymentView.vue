<!-- FIXME: Навести порядок в типизации -->

<template>
  <sm-loader v-if="isLoading"></sm-loader>

  <div
    v-else
    class="payment-view"
  >
    <h2 class="payment-view__header">{{ t('payment') }}</h2>

    <sm-no-data
      v-if="'paymentSuccess' in route.query"
      :title="t('payment_succes')"
      :text="t('payment_succes_detailed')"
    >
      <template #icon>
        <successful-payment></successful-payment>
      </template>
      <template #default>
        <sm-button
          @click="handlePay(true)"
          type="primary"
        >{{ t('return_to_payment_page') }}
        </sm-button>
      </template>
    </sm-no-data>
    <sm-no-data
      v-else-if="'paymentFail' in route.query"
      :title="t('payment_error')"
    >
      <template #icon>
        <failed-payment></failed-payment>
      </template>
      <template #default>
        <sm-button
          @click="handlePay()"
          type="primary"
        >{{ t('return_to_payment_page') }}
        </sm-button>
      </template>
    </sm-no-data>

    <template v-else-if="accounts.length">
      <section class="payment-view__section">
        <h3 class="payment-view__section-header">
          {{ t('reports_and_statistics') }}
        </h3>
        <div class="payment-view__links">
          <router-link
            :to="{ name: 'PaymentInvoices' }"
            class="payment-view__link"
          >
            <div class="payment-view__link-icon">
              <sm-icon name="Receipt"></sm-icon>
            </div>
            <p class="payment-view__link-text">{{ t('receipts') }}</p>
          </router-link>
          <router-link
            :to="{ name: 'PaymentHistory' }"
            class="payment-view__link"
          >
            <div class="payment-view__link-icon">
              <sm-icon name="RoubleCircle"></sm-icon>
            </div>
            <p class="payment-view__link-text">
              {{ t('payment_history') }}
            </p>
          </router-link>
        </div>
      </section>

      <section class="payment-view__section">
        <h3 class="payment-view__section-header">
          {{ t('personal_accounts') }}
        </h3>

        <div class="payment-view__select-wrapper">
          <sm-select
            v-model="identFilterForAccounts"
            :options="accountsOptions"
            :placeholder="t('personal_account')"
            class="payment-view__select"
            search
          ></sm-select>
        </div>

        <sm-accounts-list
          :filter="identFilterForAccounts"
          :list="filteredAccounts"
        />
      </section>
    </template>

    <sm-no-data
      v-else
      :title="t('no_personal_accounts')"
      :text="t('no_personal_accounts_detail')"
    >
      <template #icon>
        <empty-folder></empty-folder>
      </template>
      <template #default>

        <sm-button
          class="payment-view__no-accounts-button--no-data"
          type="primary"
          @click="handleAddNewIdent()"
        >
          {{ t('connect_personal_account') }}
        </sm-button>
      </template>
    </sm-no-data>

    <add-ident-modal v-model="showAddIdentModal" />
  </div>
</template>
<i18n src="./messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { computed, ref } from 'vue';

// Composables
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useAddIdent } from '@/composables/useAddIdent'

// Components
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import EmptyFolder from '@/components/illustrations/EmptyFolder.vue';
import FailedPayment from '@/components/illustrations/FailedPayment.vue';
import SuccessfulPayment from '@/components/illustrations/SuccessfulPayment.vue';
import SmAccountsList from '@/components/common/SmAccountsList/SmAccountsList.vue';
import AddIdentModal from '@/components/common/AddIdent/AddIdentModal.vue';

// Types
import { IAccountsListItem } from '@/@types/components/accountList';
import { IAccountingInfo } from '@/@types/api/accounting';
import { IAccountsListItemProcessed } from '@/@types/components/accountList'
import { ISelectOption } from '@/@types/components/ui/forms';

// Styles
import '@/views/payment/style.scss';

// Composables
const { t } = useI18n();

const store = useStore();
const route = useRoute();
const router = useRouter();
const { showAddIdentModal, handleAddNewIdent } = useAddIdent();

// Data
const isLoading = ref(false);
const identFilterForAccounts = ref<string>('');

// Computed
const accounts = computed(
  (): IAccountsListItem[] => {
    const accountsList = store.state.accounting.info?.Data || [];

    const result = accountsList
      .filter((account: IAccountingInfo) => !account.IsClosed)
      ?.map((account: IAccountingInfo) => {
        return {
          id: account.AccountID,
          title: account.Address,
          ident: account.Ident,
          date: account.DebtActualDate,
          address: account.Address,
          organization: account.CompanyName,
          cost: account.Sum,
          sumFine: account.SumFine,
          isChecked: false,
          value: account.Ident,
          subtitle: `${account.Ident} (${account.AccountType})`,
        };
      });

    return result || [];
  }
);

const accountsOptions = computed((): ISelectOption[] => (
  accounts.value.map(({ title, value }: any) => ({
    title,
    value
  }))
));

const filteredAccounts = computed((): IAccountsListItemProcessed[] => {
  const filteredAccounts = accounts.value?.map((account) => ({
    ...account,
    isChecked: false
  })) || [];

  if (identFilterForAccounts.value) {
    return filteredAccounts.filter(
      (account) => account.ident === identFilterForAccounts.value,
    )
  }

  return filteredAccounts;
});

// [START] Methods
const fetchAccountingInfo = async () => {
  try {
    await store.dispatch('accounting/fetchInfo');
  } catch (error) {
    throw Error(`Ошибка получения списка лицевых счетов: ${error}`);
  }
}

const initPage = async () => {
  fetchAccountingInfo();
}

/**
 * Перейти к оплате
 *
 * @param   {boolean}  updateAccounts  Обновить список ЛС. По-умолчанию false
 */
const handlePay = async (updateAccounts = false) => {
  if (updateAccounts) {
    fetchAccountingInfo();
  }

  router.push({ name: 'Payment' });
}
// [END] Methods

// Created
initPage();
</script>
