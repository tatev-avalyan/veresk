<template>
  <section class="invoices-view">
    <sm-loader v-if="isLoading" />

    <SmBreadcrumbs :items="breadcrumbs" />

    <div class="invoices-view__header">
      <h1 class="view__title">{{ t('invoices.title') }}</h1>
    </div>

    <div class="invoices-view__filter">
      <sm-select
        v-model="filter.address"
        :options="addressList"
        :label="t('invoices.filter.address_label')"
        class="invoices-view__filter-selector"
      />

      <sm-select
        v-model="filter.ident"
        :options="identList"
        :label="t('invoices.filter.ident_label')"
        class="invoices-view__filter-selector"
      >
        <template #dropdown-footer>
          <div class="invoices-view__dropdown-footer">
            <sm-text-button
              type="primary"
              @click="handleAddNewIdent()"
            >
              <sm-icon name="Plus" /> {{ t('invoices.add_new_account') }}
            </sm-text-button>
          </div>
        </template>
      </sm-select>
    </div>

    <sm-invoices-list :list="invoicesList"></sm-invoices-list>
  </section>

  <add-ident-modal
    v-model="showAddIdentModal"
    @add-account-by-ident="handleAddIdent()"
  />
</template>

<i18n src="@/views/payment/messages.json"></i18n>

<script
  lang="ts"
  setup
>
import { IAccountingInfo } from '@/@types/api/accounting';
import { ISelectOption } from "@/@types/components/ui/forms";
import { IInvoice } from '@/@types/components/payment';

import { computed, reactive, ref, inject } from "vue";
import { useI18n } from 'vue-i18n';
import { useAccounting } from '@/composables/accounting';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmInvoicesList from "@/components/payment/SmInvoicesList/SmInvoicesList.vue";
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue'
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import AddIdentModal from '@/components/common/AddIdent/AddIdentModal.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';

import '@/views/payment/style.scss'

// Composables

const { t } = useI18n()
const $accounting = useAccounting()
const $dayjs: any = inject('dayjs')

// Data

const isLoading = ref<boolean>(true)
const breadcrumbs = ref([
  {
    text: t('breadcrumbs.payment'),
    route: { name: "Home" },
  },
  {
    text: t('breadcrumbs.invoices'),
  },
])
const filter = reactive<{
  address: string | null
  ident: string | null
}>({
  address: null,
  ident: null,
})
const bills = ref<IInvoice[]>([])
const accountsList = ref<IAccountingInfo[]>([])
const addressList = ref<ISelectOption[]>([])
const showAddIdentModal = ref<boolean>(false)

// Computed

const identList = computed((): ISelectOption[] => {
  return accountsList
    .value
    .filter((item) => (
      (filter.address) ? item.Address === filter.address : true
    )).map((item) => ({
      title: `${item.Ident} (${item.AccountType})`,
      value: item.Ident
    }))
})

const invoicesList = computed((): IInvoice[] => {
  return bills
    .value
    .filter((invoice) => {
      if (filter.address) {
        return invoice.address === filter.address
      }

      return true
    })
    .filter((invoice) => {
      if (filter.ident) {
        return invoice.identNumber === filter.ident
      }

      return true
    }) || []
})

// Methods

const fetchAccountingInfo = () => {
  $accounting
    .fetchInfo()
    .then((result) => {
      accountsList.value = result.Data

      result
        .Data
        .map((account) => {
          // Invoices
          bills.value = [
            ...bills.value,
            ...account.Bills.map((bill): IInvoice => ({
              id: bill.ID,
              month: $dayjs(bill.Date, 'DD.MM.YYYY').format('MMMM'),
              year: $dayjs(bill.Date, 'DD.MM.YYYY').format('YYYY'),
              address: account.Address,
              identNumber: account.Ident,
              cost: bill.Accounting,
              totalCost: bill.Total,
              allowDownload: bill.HasFile,
            }))
          ]

          // Addresses
          if (account.Address && !addressList.value.find(item => item.value === account.Address)) {
            addressList.value = [
              ...addressList.value,
              {
                title: account.Address,
                value: account.Address
              }
            ]
          }
        })

      isLoading.value = false
    })
}

const handleAddNewIdent = () => {
  showAddIdentModal.value = true
}

const handleAddIdent = () => {
  console.log('--- handleAddIdent ---');
}

// Hooks

fetchAccountingInfo()
</script>