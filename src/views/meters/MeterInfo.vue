<template>
  <sm-loader v-if="pageLoading"></sm-loader>
  <div
    v-else
    class="meter-info"
  >
    <sm-breadcrumbs
      :items="breadcrumbs"
      class="meter-info__breadcrumbs"
    ></sm-breadcrumbs>
    <div class="meter-info__header">
      <meter-icon
        :resourse="currentFormMeter?.Resource || ''"
        :custom-name="currentFormMeter?.CustomName"
        :name="currentFormMeter?.Name"
        show-info-block
      ></meter-icon>
      <sm-tag :type="currentType">{{ currentStatus }}</sm-tag>
    </div>
    <sm-alert
      v-if="Boolean(currentMeter?.PeriodMessage)"
      :title="currentStatus"
      :text="currentMeter?.PeriodMessage"
      type="info"
      class="meter-info__alert"
    ></sm-alert>
    <sm-alert
      v-if="alertIsShow && meterRecheck"
      :type="alertType"
      :title="currentStatus"
      :footer-button-text="t('meter_verification_order')"
      :text="t('meter_verification_requirement')"
      @footer-click="createRequestOnMeterRecheck()"
      class="meter-info__alert"
    ></sm-alert>
    <div
      v-if="currentFormMeter"
      class="meter-info__form"
    >
      <div class="meter-info__form-fields">
        <sm-input
          v-model="meterName"
          :label="t('meter_name')"
          showCancel
        ></sm-input>
        <sm-input
          :model-value="String(currentFormMeter.FactoryNumber)"
          :label="t('meter_number')"
          disabled
        ></sm-input>
        <sm-input
          :model-value="lastMeterDate"
          :label="t('last_reading_date')"
          disabled
        ></sm-input>
        <sm-input
          v-if="currentFormMeter.NextCheckupDate"
          :model-value="currentFormMeter.NextCheckupDate"
          :label="t('next_verification')"
          disabled
        ></sm-input>
        <sm-number-input
          v-if="currentFormMeter.TariffNumberInt === 1"
          v-model="currentFormMeter.Values[0].Value"
          :label="t('meter_readings')"
          :options="numberInputOptions"
        ></sm-number-input>
        <template v-else>
          <sm-number-input
            v-model="currentFormMeter.Values[0].Value"
            :label="t('meter_readings_tariff', [currentFormMeter.Tariff1Name || 1])"
            :options="numberInputOptions"
          ></sm-number-input>
          <sm-number-input
            v-model="currentFormMeter.Values[0].ValueT2"
            :label="t('meter_readings_tariff', [currentFormMeter.Tariff2Name || 2])"
            :options="numberInputOptions"
          ></sm-number-input>
          <sm-number-input
            v-if="currentFormMeter.TariffNumberInt === 3"
            v-model="currentFormMeter.Values[0].ValueT3"
            :label="t('meter_readings_tariff', [currentFormMeter.Tariff3Name || 3])"
            :options="numberInputOptions"
          ></sm-number-input>
        </template>
      </div>
      <div class="meter-info__form-controls">
        <router-link
          :to="{
            name: 'MetersHistory',
            params: { id: meterId },
            query: {
              uniqueNum: uniqueNum,
            },
          }"
          class="meter-info__stat-link"
        >
          <sm-second-button>{{ t('history_and_statistics') }}</sm-second-button><sm-icon
            name="ChevronRight"
            size="24"
          ></sm-icon>
        </router-link>
        <sm-button
          :loading="saveButtonLoading"
          :disabled="saveButtonIsDisabled"
          @click="onSaveMeterData()"
          type="primary"
          class="meters-info__save-btn"
        >{{ t('save') }}</sm-button>
      </div>
    </div>
  </div>
</template>
<i18n src="./messages.json"></i18n>

<script lang="ts" setup>
import { computed, ref, watch, inject, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';
import { cloneDeep, isEqual } from 'lodash';
import { useI18n } from 'vue-i18n';

import './style.scss';
import type { IMeterInfo, ISaveMeterValuePayload } from '@/@types/api/meters';
import type { TagType } from '@/@types/components/ui/tags';
import {
  METER_STATUS_MAP,
  VERIFICATION_STATUS_KEY,
  BLOCKED_STATUS_KEY,
  TRANSFER_STATUS_KEY,
  TRANSFERED_STATUS_KEY,
} from '@/@types/api/meters';
import type { INotificationsPlugin } from '@/plugins/notifications/@types';
import type { IAlertsObject } from './types';
import { TAG_COMPONENT_TYPES_MAP } from './types';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmAlert from '@/components/ui/SmAlert/SmAlert.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import MeterIcon from './MeterIcon.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmNumberInput from '@/components/ui/form/SmNumberInput/SmNumberInput.vue';
import SmTag from '@/components/ui/SmTag/SmTag.vue';

const { t } = useI18n();
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

const ALERT_ACTIVE_STATUSES: (keyof typeof METER_STATUS_MAP)[] = [
  VERIFICATION_STATUS_KEY,
  BLOCKED_STATUS_KEY,
];

const $route = useRoute();
const $router = useRouter();
const $store = useStore();
const $bus: any = inject('bus');
const dayjs: any = inject('dayjs')

const pageLoading = ref(false);
const saveButtonLoading = ref(false);
const currentMeter = ref<IMeterInfo | null>(null);
const currentFormMeter = ref<IMeterInfo | null>(null);
const verificationCreated = ref(false);

const breadcrumbs = computed(() => [
  { text: 'Показания', route: { name: 'Meters' } },
  {
    text: `Счётчик: ${currentMeter.value?.Resource}`,
  },
]);

const numberInputOptions = computed(() => {
  const minimumValue = '0';
  let decimalPlaces = '5';
  let maximumValue = '10000000000000';

  if (currentFormMeter.value) {
    decimalPlaces = String(currentFormMeter.value.NumberOfDecimalPlaces);
    maximumValue = '9'.repeat(currentFormMeter.value.NumberOfIntegerPart);
  }

  return {
    alwaysAllowDecimalCharacter: true,
    allowDecimalPadding: false,
    caretPositionOnFocus: 'end',
    currencySymbolPlacement: 's',
    decimalCharacterAlternative: ',',
    emptyInputBehavior: 'null',
    watchExternalChanges: true,
    leadingZero: 'keep',
    minimumValue,
    decimalPlaces,
    maximumValue,
    digitGroupSeparator: '',
    showWarnings: false,
    readOnly: saveMeterValesIsDisabled.value,
  };
});

// onMounted(() => {

// })

const meterId = computed((): number => +$route.params?.id);

const uniqueNum = computed(() => {
  return currentMeter.value?.UniqueNum;
});

const meterRecheck = computed(() => {
  const current = currentMeter.value;

  const allowVerificationRequest = current?.AllowMeterVerificationRequest;
  const isCheckupDueSoon = getDiffCheckupDate(current?.NextCheckupDate || '') <= 30;

  return allowVerificationRequest && isCheckupDueSoon;
});

const alertIsShow = computed(() => {
  if (!currentMeter.value) return false;

  return (
    ALERT_ACTIVE_STATUSES.includes(currentMeter.value?.statusCode) &&
    !verificationCreated.value
  );
});

const alertType = computed(() => {
  if (currentMeter.value?.statusCode === BLOCKED_STATUS_KEY) {
    return 'error';
  }
  return 'warning';
});

const currentStatus = computed(() => {
  if (!currentMeter.value) return '';

  return String(METER_STATUS_MAP[currentMeter.value.statusCode]);
});

const saveButtonIsDisabled = computed(() => {
  const changingMeter = currentFormMeter.value;
  const oldMeter = currentMeter.value;

  if (!changingMeter || !oldMeter) return true;

  const tariffNumber = changingMeter.TariffNumberInt;
  const changingMeterValue = changingMeter.Values[0];
  const oldMeterValue = oldMeter.Values[0];

  if (tariffNumber === 1 && !changingMeterValue.Value) return true;

  if (
    tariffNumber === 2 &&
    (!changingMeterValue.Value || !changingMeterValue.ValueT2)
  ) {
    return true;
  }

  if (
    tariffNumber === 3 &&
    (!changingMeterValue.Value ||
      !changingMeterValue.ValueT2 ||
      !changingMeterValue.ValueT3)
  ) {
    return true;
  }

  const changingMeterFormValues = {
    name: String(changingMeter.CustomName || changingMeter.Name),
    value: String(changingMeterValue.Value),
    value2: String(changingMeterValue.ValueT2),
    value3: String(changingMeterValue.ValueT3),
  };
  const oldMeterFormValues = {
    name: String(oldMeter.CustomName || oldMeter.Name),
    value: String(oldMeterValue.Value),
    value2: String(oldMeterValue.ValueT2),
    value3: String(oldMeterValue.ValueT3),
  };

  return isEqual(changingMeterFormValues, oldMeterFormValues);
});

const meterName = computed({
  get() {
    const meter = currentFormMeter.value;

    if (!meter) return '';

    return String(meter.CustomName || '');
  },

  set(v) {
    const meter = currentFormMeter.value;

    if (!meter) return;

    meter.CustomName = v || '';
  },
});

const lastMeterDate = computed(() => {
  const meter = currentFormMeter.value;

  if (!meter) return '';

  return String(meter.Values[0].Period);
});

const currentType = computed<TagType>(() => {
  const statusCode = currentMeter.value?.statusCode;

  if (!statusCode || !(statusCode in TAG_COMPONENT_TYPES_MAP)) return 'neutral';

  return TAG_COMPONENT_TYPES_MAP[statusCode];
});

const saveMeterValesIsDisabled = computed(() => {
  const STATUSES_WITH_AUTHORIZED_TRANSMISSION_OF_READINGS = [
    TRANSFERED_STATUS_KEY,
    TRANSFER_STATUS_KEY,
    VERIFICATION_STATUS_KEY,
  ];

  if (!currentMeter.value?.statusCode) return true;

  return !STATUSES_WITH_AUTHORIZED_TRANSMISSION_OF_READINGS.includes(
    currentMeter.value.statusCode,
  );
});

watch(currentMeter, () => {
  currentFormMeter.value = cloneDeep(currentMeter.value);
});

async function initPage() {
  const meterId = $route.params?.id;
  const meters = $store.state.meters.meters;

  if (!meterId) $router.replace({ name: 'NotFound' });

  if (!meters.length) {
    pageLoading.value = true;

    await new Promise((resolve) =>
      $bus.on('metersIsLoaded', () => resolve(true)),
    );
  }

  currentMeter.value =
    ($store.state.meters.meters as IMeterInfo[]).find(
      (meter) => String(meter.ID) === meterId,
    ) || null;

  if (!currentMeter.value) $router.replace({ name: 'NotFound' });

  currentFormMeter.value = cloneDeep(currentMeter.value);
  pageLoading.value = false;
}

function getDiffCheckupDate(nextCheckupDate: string) {
  let diff = null;

  if (nextCheckupDate) {
    const checkupDate = dayjs(nextCheckupDate, 'DD-MM-YYYY');
    const nowDate = dayjs(new Date());

    const dayjsDuration = dayjs.duration(checkupDate.diff(nowDate));

    diff = dayjsDuration.$ms;
  }

  return diff || 9999;
}

async function createRequestOnMeterRecheck() {
  const meter = currentFormMeter.value;

  if (!meter) return;

  await sendRequestWithAlerts(
    async () => {
      await $store.dispatch('meters/createRequestOnMeterRecheck', meter.ID);
    },
    {
      defaultSuccessMessage: t('succses_create_meter_verification'),
      defaultErrorMessage: t('error_create_meter_verification'),
    },
  );
}

async function onSaveMeterData() {
  const meter = currentFormMeter.value;
  const oldMeter = currentMeter.value;

  if (saveButtonIsDisabled.value || !meter || !oldMeter) return;

  const tariffNumber = meter.TariffNumberInt;

  saveButtonLoading.value = true;

  if (meter.CustomName !== oldMeter.CustomName) {
    await sendRequestWithAlerts(
      async () => {
        await $store.dispatch('meters/saveCustomName', {
          MeterUniqueNumber: meter.UniqueNum,
          CustomName: meter.CustomName,
        });

        oldMeter.CustomName = meter.CustomName;
      },
      {
        defaultSuccessMessage: t('succses_save_meter_custom_name'),
        defaultErrorMessage: t('error_save_meter_custom_name'),
      },
    );
  }

  if (saveMeterValesIsDisabled.value) {
    saveButtonLoading.value = false;
    return;
  }

  const changingMeterFormValues = {
    value: String(meter.Values[0].Value),
    value2: String(meter.Values[0].ValueT2),
    value3: String(meter.Values[0].ValueT3),
  };
  const oldMeterFormValues = {
    value: String(oldMeter.Values[0].Value),
    value2: String(oldMeter.Values[0].ValueT2),
    value3: String(oldMeter.Values[0].ValueT3),
  };
  const meterValueIsChanged = isEqual(
    changingMeterFormValues,
    oldMeterFormValues,
  );

  if (!meterValueIsChanged) {
    const payload: ISaveMeterValuePayload = {
      MeterId: meter.ID,
      Value: meter.Values[0].Value,
    };

    if (tariffNumber > 1) payload.ValueT2 = meter.Values[0].ValueT2;
    if (tariffNumber > 2) payload.ValueT3 = meter.Values[0].ValueT3;

    await sendRequestWithAlerts(
      async () => {
        await $store.dispatch('meters/saveMeterValue', payload);

        oldMeter.Values[0].Value = meter.Values[0].Value;
        oldMeter.Values[0].ValueT2 = meter.Values[0].ValueT2;
        oldMeter.Values[0].ValueT3 = meter.Values[0].ValueT3;
        $router.push({ name: 'Meters' });
      },
      {
        defaultSuccessMessage: t('succses_save_meter_value'),
        defaultErrorMessage: t('error_save_meter_value'),
      },
    );
  }

  saveButtonLoading.value = false;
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
      error instanceof Error && error.message !== 'Network Error' ? error.message : defaultErrorMessage;

    createPush({
      type: 'error',
      message: errorMessage,
      duration: 6000,
    });
  }
}

initPage();

onMounted(() => {
  document.title = document.title.replace(/_meterName_/, `"${meterName.value}"`);
})
</script>
