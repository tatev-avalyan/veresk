<template>
  <div class="meters-info">
    <sm-breadcrumbs :items="BREADCRUMBS"></sm-breadcrumbs>
    <h2 class="meters-info__header">{{ t('what_is_verification') }}</h2>
    <p>
      {{ t('procedure_verification_meter_compliance') }}
    </p>
    <p>
      {{ t('meter_verification_reminder') }}
    </p>
    <div class="meters-info__frequent-questions">
      <h3 class="meters-info__sub-header">
        {{ t('frequently_asked_questions') }}
      </h3>
      <the-accordion-item
        :title="t('meter_verification_penalty')"
        :text="t('meter_verification_penalty_2')"
      ></the-accordion-item>
      <the-accordion-item
        :title="t('meter_verification_consequences')"
        :text="t('meter_verification_penalty_2')"
      ></the-accordion-item>
      <the-accordion-item
        :title="t('meter_verification_duration')"
        :text="t('meter_verification_penalty_2')"
      ></the-accordion-item>
    </div>
    <sm-button
      :loading="createMeterVerificationModal.loading"
      :disabled="!createMeterVerificationModal.meters.length"
      @click="onToggleShowCreateMeterVerificationModal()"
      type="primary"
      class="meters-info__order-meter-verification-btn"
      >{{ t('meter_verification_order') }}</sm-button
    >
  </div>
  <sm-modal
    v-model="createMeterVerificationModal.show"
    :title="t('create_meter_verification_modal_title')"
  >
    <template #body>
      <div class="meters-modal-body meters-info__modal-body">
        <sm-select
          v-model="createMeterVerificationModal.selectedMeterID"
          :options="createMeterVerificationModal.meters"
          :label="t('select_meter')"
        ></sm-select>
      </div>
    </template>
    <template #footer>
      <div class="meters-modal-footer meters-info__modal-footer">
        <sm-button
          :disabled="!createMeterVerificationModal.selectedMeterID"
          :loading="createMeterVerificationModal.loading"
          @click="createRequestOnMeterRecheck()"
          type="primary"
          class="meters-modal-send-btn meters-info__modal-send-btn"
          >{{ t('meter_verification_order') }}</sm-button
        >
      </div>
    </template>
  </sm-modal>
</template>
<i18n src="./messages.json"></i18n>

<script lang="ts" setup>
import { reactive, inject } from 'vue';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';

import './style.scss';
import type { IMeterInfo } from '@/@types/api/meters';
import type { INotificationsPlugin } from '@/plugins/notifications/@types';
import type { IAlertsObject } from './types';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import TheAccordionItem from '@/components/ui/accordion/TheAccordionItem/TheAccordionItem.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';

interface IMeterInfoFromSelect extends IMeterInfo {
  title: string;
  subtitle: string;
  value: IMeterInfo['ID'];
}

interface ICreateMeterVerificationModal {
  show: boolean;
  loading: boolean;
  selectedMeterID: number | null;
  meters: IMeterInfoFromSelect[];
}

const { t } = useI18n();
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

const BREADCRUMBS = [
  { text: t('meter_readings'), route: { name: 'Meters' } },
  {
    text: t('what_is_verification'),
  },
];

const $store = useStore();
const $bus: any = inject('bus');

const createMeterVerificationModal = reactive<ICreateMeterVerificationModal>({
  show: false,
  loading: false,
  selectedMeterID: null,
  meters: [],
});

initMeterVerificationModal();

async function initMeterVerificationModal() {
  const meters = $store.state.meters.meters;

  createMeterVerificationModal.loading = true;

  if (!meters.length) {
    await new Promise((resolve) =>
      $bus.on('metersIsLoaded', () => resolve(true)),
    );
  }

  createMeterVerificationModal.meters = await (
    $store.state.meters.meters as IMeterInfo[]
  ).map((meter) => {
    return {
      ...meter,
      value: meter.ID,
      title: String(meter.CustomName || meter.Name || meter.FactoryNumber),
      subtitle: String(meter.FactoryNumber),
    };
  });
  createMeterVerificationModal.loading = false;
}

async function createRequestOnMeterRecheck() {
  const meterId = createMeterVerificationModal.selectedMeterID;
  const meters = createMeterVerificationModal.meters;

  if (!meterId) return;

  const meter = meters.find((meter) => meter.ID === meterId);

  if (!meter) return;

  await sendRequestWithAlerts(
    async () => {
      createMeterVerificationModal.loading = true;

      await $store.dispatch('meters/createRequestOnMeterRecheck', meter.ID);
    },
    {
      defaultSuccessMessage: t('succses_create_meter_verification'),
      defaultErrorMessage: t('error_create_meter_verification'),
    },
  ).finally(() => (createMeterVerificationModal.loading = false));
}

async function sendRequestWithAlerts(
  callback: () => Promise<void>,
  { defaultSuccessMessage, defaultErrorMessage }: IAlertsObject,
) {
  try {
    await callback();

    createPush({
      type: 'success',
      message: defaultSuccessMessage,
      duration: 6000,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : defaultErrorMessage;

    createPush({
      type: 'error',
      message: errorMessage,
      duration: 6000,
    });
  }
}

function onToggleShowCreateMeterVerificationModal() {
  createMeterVerificationModal.show = !createMeterVerificationModal.show;

  if (!createMeterVerificationModal.show) {
    createMeterVerificationModal.selectedMeterID = null;
  }
}
</script>
