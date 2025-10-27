<template>
  <div class="payment-notification-card">
    <div class="payment-notification-card__header">
      <p class="payment-notification-card__cost">{{ stringCost }} ₽</p>
      <sm-icon
        name="RoubleCircle"
        class="payment-notification-card__icon"
      />
    </div>
    <p v-if="cost > 0 && comission > 0">
      {{ t('includes_comission', [formatNumberToLocale(comission)]) }}
    </p>
    <div class="payment-notification-card__body">
      <p class="payment-notification-card__count">
        {{ t('idents', props.count) }}
      </p>

      <p
        v-if="count"
        class="payment-notification-card__title"
      >
        {{ t('pending_payment') }}
      </p>
    </div>

    <sm-second-button
      v-if="canPayForAllAccounts"
      @click="handleClickPayAll()"
    >
      {{ textButton(count) }}
    </sm-second-button>

    <add-ident-modal v-model="showAddIdentModal" />
  </div>
</template>

<i18n src="@/components/common/SmPaymentCard/messages.json"></i18n>
<script lang="ts" setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useAddIdent } from '@/composables/useAddIdent'

import '@/components/common/SmPaymentCard/style.scss';
import { formatNumberToLocale } from '@/utils/formatNumberToLocale';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';
import AddIdentModal from '@/components/common/AddIdent/AddIdentModal.vue';

// [START] Types and interfaces
interface IProps {
  cost: number;
  comission: number;
  count: number;
  canPayForAllAccounts: boolean;
}
// [END] Types and interfaces

const router = useRouter();

const { t } = useI18n();
const { showAddIdentModal, handleAddNewIdent } = useAddIdent();

// [START] Props
const props = withDefaults(defineProps<IProps>(), {
  cost: 0,
  count: 0,
});
// [END] Props

// [START] Computed
const stringCost = computed(() => formatNumberToLocale(props.cost));
// [END] Computed

const textButton = (count: number): string => {
  return count ? t('pay_all') : t('add_personal_account');
}

function handleClickPayAll() {
  if (props.count) {
    onPayAll();

    return;
  }

  handleAddNewIdent();
}

function onPayAll() {
  if (!props.canPayForAllAccounts) return;

  router.push({ name: 'PaymentAll' });
}
</script>
