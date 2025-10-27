<template>
  <sm-loader v-if="isLoadingPage" />

  <template v-else>
    <sm-breadcrumbs :items="breadcrumbs" />

    <sm-page-header :title="t('payment_history_title')" />

    <div class="payment-history__filter">
      <sm-select
        v-model="identFilter"
        :options="identList"
        :label="t('filter.ident_label')"
        class="payment-history__filter-selector"
      />
    </div>

    <div
      v-if="filteredPayments.length"
      class="payment-history-table"
    >
      <div class="page-block">
        <the-table
          :header="table.header"
          :body="table.body"
          class="history-custom-table"
        >
          <template #body(hasCheck)="{ row, index, rowIndex }">
            <span v-if="row[index].title">
              <sm-icon
                @click="handleDownloadCheck(rowIndex)"
                name="FilePdf"
                size="24"
                class="history-custom-table__file-icon"
              /></span>
            <span v-else>-</span>
          </template>
        </the-table>
      </div>
    </div>

    <div
      v-else-if="!filteredPayments.length"
      class="page-block"
    >
      <sm-no-data
        :title="t('no_history_title')"
        class="payment-history-no-data"
      >
        <template #icon>
          <access-history-no-data />
        </template>
      </sm-no-data>
    </div>

    <sm-no-data
      v-else-if="!isShowErrorsContent"
      :title="t('no_history_title')"
      class="payment-history-no-data"
    >
      <template #icon>
        <access-history-deny />
      </template>
      <template #text>
        <p>
          {{ t('no_history_text') }}
          <a
            href="#"
            class="payment-history-no-data__link"
          >{{
            t('no_history_text_support_team')
          }}</a>
        </p>
      </template>
    </sm-no-data>
  </template>
</template>

<i18n src="@/views/payment/messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { ref, computed, onMounted, inject } from 'vue';
import dayjs from 'dayjs';

// Composables
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';
import { useAccounting } from '@/composables/accounting';

// Components
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import TheTable from '@/components/ui/TheTable/TheTable.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import AccessHistoryDeny from '@/components/illustrations/AccessHistoryDeny.vue';
import AccessHistoryNoData from '@/components/illustrations/AccessHistoryNoData.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

// Types
import type { IPaymentInfo, IAccountingInfo } from '@/@types/api/accounting';
import type { ISelectOption } from '@/@types/components/ui/forms';
import { IBreadcrumbsItem } from '@/@types/components/ui/breadcrumbs';
import type { IPaymentsOption as IPaymentsOptionAccounting } from '@/@types/accounting';

// Styles
import '@/views/payment/style.scss';

const store = useStore();
const { t } = useI18n();
const { createPush }: any = inject('notifications-plugin');

// [START] Variables
const { fetchInfo } = useAccounting();
const isLoadingPage = ref(false);
const isShowErrorsContent = ref(false);
const identFilter = ref<string>('');
const accountsList = ref<IAccountingInfo[]>([]);
const addressList = ref<ISelectOption[]>([]);

// [END] Variables

// [START] Computed
const breadcrumbs = computed((): IBreadcrumbsItem[] => [
  { text: t('breadcrumbs.payment'), route: { name: 'Payment' } },
  { text: t('breadcrumbs.payment_history') },
]);

const payments = computed((): IPaymentsOptionAccounting[] | [] => {
  return store.getters['accounting/getPayments'];
});

const identList = computed<ISelectOption[]>(() => {
  return accountsList.value.map((item) => ({
    title: item.Address,
    subtitle: `${item.Ident} (${item.AccountType})`,
    value: item.Ident,
  }));
});

const filteredPayments = computed(() => {
  const cachedIdentFilter = identFilter.value;
  let currentPayments = payments.value
    .map((item) => [...item.payment, ...item.insurancePayments])
    .flat()
    .sort((itemA, itemB) => {
      const dayA = dayjs(itemA.Date, 'DD.MM.YYYY');
      const dayB = dayjs(itemB.Date, 'DD.MM.YYYY');
      return Number(dayB) - Number(dayA);
    });

  if (cachedIdentFilter) {
    currentPayments = currentPayments.filter(
      (payment) => payment.Ident === cachedIdentFilter,
    );
  }

  return currentPayments;
});

const paymentsTableData = computed(() => {
  return filteredPayments.value.map((item) => {
    const { Date: date, PaymentType, Sum: sum, HasCheck: hasCheck } = item;

    let paymentType = '';

    switch (PaymentType) {
      case 'PaymentInfo' || 'PaymentAccounts':
        paymentType = t('housing_communal_services');
        break;
      case null:
        paymentType = t('insurance');
        break;
    }

    return {
      date,
      paymentType,
      sum,
      hasCheck,
    };
  });
});

const table = computed(() => {
  const body = paymentsTableData.value.map((item: IPaymentInfo) => {
    const keys = Object.keys(item);
    const bodyCellData = keys.map((key, index) => {
      if (index === keys.length - 1) {
        return {
          title: item[key],
          alias: key,
          align: 'center',
        };
      }
      return {
        title: item[key],
        alias: key,
        align: 'left',
      };
    });
    return bodyCellData;
  });

  const table = {
    header: [
      {
        title: t('date'),
        alias: 'date',
        align: 'left',
      },
      {
        title: t('type'),
        alias: 'paymentType',
        align: 'left',
      },
      {
        title: t('sum'),
        alias: 'sum',
        align: 'left',
      },
      {
        title: 'Чек',
        alias: 'hasCheck',
        align: 'center',
      },
    ],
    body: body,
  };

  return table;
});

// [END] Computed

// [START] Methods
async function getAccountingInfo() {
  try {
    isLoadingPage.value = true;

    await fetchInfo().then((result) => {
      accountsList.value = result.Data;

      result.Data.map((account) => {
        // Addresses
        if (
          account.Address &&
          !addressList.value.find((item) => item.value === account.Address)
        ) {
          addressList.value = [
            ...addressList.value,
            {
              title: account.Address,
              value: account.Address,
            },
          ];
        }
      });
    });
  } catch (error) {
    isShowErrorsContent.value = true;
  } finally {
    isLoadingPage.value = false;
  }
}

const handleDownloadCheck = async (paymentIndex: number) => {
  const findedPayment = filteredPayments.value[paymentIndex];

  try {
    await store.dispatch('accounting/downloadCheckFile', {
      id: findedPayment.ID,
      paymentType: findedPayment.PaymentType,
      name: `${t('file_name', [findedPayment.ID])}.pdf`,
    });
  } catch (error) {
    const text = t('check_error');

    createPush({
      type: 'error',
      message: text,
      duration: 5000,
    });
  }
}
// [END] Methods

// [START] Hooks
onMounted(() => {
  getAccountingInfo();
});
// [END] Hooks
</script>
