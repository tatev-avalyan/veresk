<template>
  <div
    class="pay-ident-card"
    :class="classList"
  >
    <div class="pay-ident-item__ident-info">
      <div class="pay-ident-item__ident">
        <p class="pay-ident-item__ident-title">
          {{ item.title }}
        </p>
        <p class="pay-ident-item__ident-number">№ {{ item.ident }}</p>
      </div>

      <div class="pay-ident-item__cost">
        <p class="pay-ident-item__value">{{ formatCost(item.cost) }} ₽</p>
        <p class="pay-ident-item__date">{{ t('for') + ' ' + item.date }}</p>
      </div>
    </div>

    <div class="pay-ident-item__address-info">
      <p class="pay-ident-item__address">{{ item.address }}</p>
      <p class="pay-ident-item__organization">{{ item.organization }}</p>
    </div>

    <div class="pay-ident-item__actions">
      <sm-second-button
        v-if="showPaymentButton"
        type="primary"
        @click="handleGoToPay(item.id)"
      >
        {{ t('go_to_payment') }}
      </sm-second-button>
      <the-radiobutton
        :data-value="item.ident"
        :model-value="item.isChecked"
        size="big"
        class="pay-ident-item__check"
        @click="handleCheckItem"
      />
    </div>
  </div>
</template>

<i18n src="@/components/common/SmPayIdentCard/messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { computed } from 'vue';
import { formatNumberToLocale } from '@/utils/formatNumberToLocale';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

// Types
import type { IAccountsListItem } from '@/@types/components/payment';

// Components
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';
import TheRadiobutton from '@/components/ui/form/TheRadiobutton/TheRadiobutton.vue';

// Styles
import '@/components/common/SmPayIdentCard/style.scss';

const { t } = useI18n();
const $router = useRouter()

// [START] Types and interfaces

interface IProps {
  item: IAccountsListItem;
  showPaymentButton?: boolean;
}
// [END] Types and interfaces

// [START] Props
const props = withDefaults(defineProps<IProps>(), {
  list: () => [],
  showPaymentButton: true,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'checkCard', value: { value: boolean; ident: string }): void;
}>();
// [END] Emits

// [START] Computed properties
const classList = computed((): string => {
  return [props.item.isChecked && 'checked'].filter(Boolean).join(' ');
});
// [END] Computed properties

// [START] Methods
const formatCost = (cost: number): string => formatNumberToLocale(cost);


const handleCheckItem = (): void => {
  emits('checkCard', {
    value: !props.item.isChecked,
    ident: props.item.ident,
  });
};

const handleGoToPay = (id: number) => {
  // TODO:
  $router.push({
    name: 'PaymentAccount',
    params: { id }
  })
}
// [END] Methods
</script>
