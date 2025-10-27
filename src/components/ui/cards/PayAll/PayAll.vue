<template>
  <div class="pay-all-card">
    <div class="pay-all-card__content">
      <div class="pay-all-card__description">
        <p class="pay-all-card__ident-cols">{{ props.cols }} лицевых счета</p>
        <p class="pay-all-card__status">
          {{ props.status }}
        </p>
      </div>

      <p class="pay-all-card__cost">{{ cost }} ₽</p>
    </div>
    <SmTextButton type="primary"> Оплатить все </SmTextButton>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { formatNumberToLocale } from '@/utils/formatNumberToLocale';

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';

import '@/components/ui/cards/PayAll/style.scss';

// [START] Types and interfaces
interface IProps {
  cols: number;
  status: string;
  cost: number;
}
// [END] Types and interfaces

// [START] Props
const props = withDefaults(defineProps<IProps>(), {
  cols: 0,
  status: 'Ожидают оплаты',
  cost: 0,
});
// [END] Props

// [START] Computed
const cost = computed(() => formatNumberToLocale(props.cost));
// [END] Computed
</script>
