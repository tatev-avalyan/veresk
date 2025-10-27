<template>
  <sm-no-data
    v-if="!props.list.length"
    :title="t('no_data_title')"
    class="payment-invoices-list__no-data"
  >
    <template #icon>
      <access-history-no-data />
    </template>
  </sm-no-data>

  <ul
    v-if="props.list.length"
    class="payment-invoces-list"
  >
    <li
      v-for="(item, i) in props.list"
      :key="`invoice-card-${i}`"
      class="payment-invoces-list__item"
    >
      <article class="payment-invoces-list__card">
        <div class="payment-invoces-list__header">
          <div class="payment-invoces-list__header-content">
            <p class="payment-invoces-list__title">
              {{ t('card.title', [item.month]) }}
            </p>
            <p class="payment-invoces-list__number">
              {{ t('card.ident_number', [item.identNumber]) }}
            </p>
          </div>
          <time class="payment-invoces-list__year">{{ item.year }}</time>
        </div>

        <ul class="payment-invoces-list__fieldset">
          <li class="payment-invoces-list__field">
            {{ item.address }}
          </li>
          <li class="payment-invoces-list__field">
            {{ t('card.cost', [item.cost]) }}
          </li>
        </ul>

        <div class="payment-invoces-list__footer">
          <p
            class="payment-invoces-list__total-cost"
            v-html="t('card.total_cost', [item.totalCost])"
          ></p>

          <sm-button
            v-if="item.allowDownload"
            type="primary"
            size="small"
            :title="t('card.download_title')"
            @click="handleDownloadInvoice(item)"
          >
            <sm-icon name="download" />
          </sm-button>
        </div>
      </article>
    </li>
  </ul>
</template>

<i18n src="@/components/payment/SmInvoicesList/messages.json"></i18n>

<script
  lang="ts"
  setup
>
import '@/components/payment/SmInvoicesList/style.scss'

import { IInvoice } from '@/@types/components/payment'

import { useI18n } from 'vue-i18n';
import { inject } from 'vue';
import { useStore } from 'vuex';

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import AccessHistoryNoData from '@/components/illustrations/AccessHistoryNoData.vue';

// Composables

const { t } = useI18n()
const store = useStore();

const { createPush }: any = inject('notifications-plugin');
// Props

const props = defineProps<{
  list: IInvoice[]
}>()

// Methods
const handleDownloadInvoice = async (invoice: IInvoice) => {
  try {
    await store.dispatch('bills/downloadInvoice', {
      id: invoice.id,
      name: `${t('file_name', [invoice.month, invoice.year, invoice.identNumber])}.pdf`
    })
  } catch (error) {
    const text = t('receipt_error');

    createPush({
      type: 'error',
      message: text,
      duration: 5000,
    });
  }
}
</script>