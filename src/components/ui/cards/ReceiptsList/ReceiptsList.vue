<template>
  <div class="receipts-list">
    <SmList :list="props.list">
      <template #default="{ item }">
        <div class="receipts-list__item">
          <div class="receipts-list__header">
            <div class="receipts-list__title-column">
              <p class="receipts-list__title">Квитанция за {{ item.month }}</p>
              <p class="receipts-list__ident">№ {{ item.ident }}</p>
            </div>

            <p class="receipts-list__year">{{ item.year }} г</p>
          </div>

          <div class="receipts-list__body">
            <p class="receipts-list__address">{{ item.address }}</p>
            <p class="receipts-list__cost">
              Начислено: {{ formatCost(item.cost) }} ₽
            </p>
          </div>

          <div class="receipts-list__footer">
            <p class="receipts-list__cost-title">
              К оплате: <span>{{ formatCost(item.cost) }} ₽</span>
            </p>

            <SmButton
              type="secondary"
              size="small"
            >
              <sm-icon name="Download" />
            </SmButton>
          </div>
        </div>
      </template>
    </SmList>
  </div>
</template>

<script lang="ts" setup>
import { formatNumberToLocale } from '@/utils/formatNumberToLocale';

import SmList from '@/components/ui/SmList/SmList.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/cards/ReceiptsList/style.scss';

// [START] Types and interfaces
interface IReceipt {
  month: string;
  ident: string;
  address: string;
  cost: number;
  year: number;
}

type List = IReceipt[] | [];

interface IProps {
  list: List;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Methods
const formatCost = (cost: number): string => formatNumberToLocale(cost);
// [END] Methods
</script>
