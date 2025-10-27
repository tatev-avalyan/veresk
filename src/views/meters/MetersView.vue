<template>
  <div class="meters-view">
    <h2 class="meters-view__page-header">{{ t('meter_readings') }}</h2>

    <sm-loader v-if="isLoading"></sm-loader>

    <template v-else-if="meters.length">
      <!-- Filter -->
      <div class="page-block-row">
        <sm-select
          v-model="metersIdentFilter"
          :options="accounts"
          :label="'Лицевой счет'"
          :loading="accountsLoading"
          search
        ></sm-select>
      </div>

      <template v-if="filteredMeterKeys.length">
        <!-- Meters by categry -->
        <div
          v-for="(meterKey, index) in filteredMeterKeys"
          :key="meterKey"
          class="meters-view__meters-block"
        >
          <div class="meters-view__meters-block-head">
            <!-- TODO: Переименовать переменные. Это не константы -->
            <sm-icon
              :name="METERS_CATEGORY[meterKey].icon"
              size="24"
            ></sm-icon>
            <h3>{{ METERS_CATEGORY[meterKey].title }}</h3>
          </div>

          <!-- TODO: Вынести в компонент списка. -->
          <div class="meters-view__meters-list">
            <meter-card
              v-for="meter in metersByCategory[meterKey]"
              :key="meter.ID"
              :meter="meter"
              @transmit="onOpenTransmitModal(meter)"
              @question="onRedirectToInfoPage()"
              @open-detailed="onOpenDetailedMeterInfo(meter.ID)"
            ></meter-card>
          </div>

          <!-- No meters in category -->
          <div
            v-if="index === 0"
            class="meters-view__meter-alert"
          >
            <h3 class="meters-view__meter-alert-header">
              {{ t('meter_not_showing') }}
            </h3>
            <p class="meters-view__meter-alert-description">
              {{ t('easy_to_install_or_replace_meter') }}
            </p>
            <sm-second-button
              @click="onApply()"
              type="primary"
              class="meters-view__meter-alert-button"
            >{{ t('apply') }}</sm-second-button>
          </div>
        </div>
      </template>

      <!-- No filtered meters -->
      <sm-no-data
        v-else
        :title="t('no_meters_title')"
        :text="t('no_meters_text')"
      >
        <template #icon>
          <access-meters-deny></access-meters-deny>
        </template>
        <template #default>
          <sm-button
            type="secondary"
            class="meters-view__go-to-profile-btn"
          ><router-link :to="{ name: 'Profile' }">{{
            t('go_to_profile')
              }}</router-link>
          </sm-button>
        </template>
      </sm-no-data>
    </template>

    <!-- No data -->
    <sm-no-data
      v-else
      :title="user?.accounts?.length ? t('no_meters_title') : t('no_ls_title')"
      :text="user?.accounts?.length ? t('no_meters_text') : t('no_ls_text')"
    >
      <template #icon>
        <access-meters-deny v-if="user?.accounts?.length"></access-meters-deny>
        <access-meters v-else></access-meters>
      </template>
      <template #default>
        <sm-button
          type="secondary"
          class="meters-view__go-to-profile-btn"
        ><router-link :to="{ name: 'Profile' }">{{
          t('go_to_profile')
            }}</router-link>
        </sm-button>
      </template>
    </sm-no-data>

    <!-- TODO: Вынести в отдельный компонент -->
    <sm-modal
      v-model="transmitModalState.show"
      :title="t('meter_readings_transmission')"
    >
      <template #body>
        <div
          v-if="transmitModalState.meter"
          class="meters-modal-body meters-view__modal-body"
        >
          <meter-icon
            :resourse="transmitModalState.meter.Resource"
            :custom-name="transmitModalState.meter.CustomName"
            :name="transmitModalState.meter.Name"
            :factory-number="transmitModalState.meter.FactoryNumber"
            class="meters-view__modal-icon"
            show-info-block
          ></meter-icon>
          <div class="meters-view__modal-fields">
            <sm-number-input
              v-if="transmitModalState.meter.TariffNumberInt === 1"
              v-model="transmitModalState.meter.Values[0].Value"
              :label="t('meter_readings')"
              :options="numberInputOptions"
            ></sm-number-input>
            <template v-else>
              <sm-number-input
                v-model="transmitModalState.meter.Values[0].Value"
                :label="t('meter_readings_tariff', [transmitModalState.meter.Tariff1Name || 1])"
                :options="numberInputOptions"
              ></sm-number-input>
              <sm-number-input
                v-model="transmitModalState.meter.Values[0].ValueT2"
                :label="t('meter_readings_tariff', [transmitModalState.meter.Tariff2Name || 2])"
                :options="numberInputOptions"
              ></sm-number-input>
              <sm-number-input
                v-if="transmitModalState.meter.TariffNumberInt === 3"
                v-model="transmitModalState.meter.Values[0].ValueT3"
                :label="t('meter_readings_tariff', [transmitModalState.meter.Tariff3Name || 3])"
                :options="numberInputOptions"
              ></sm-number-input>
            </template>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="meters-modal-footer meters-view__modal-footer">
          <sm-button
            :disabled="sendTransmitModalButtonIsDisabled"
            :loading="transmitModalState.loading"
            @click="handleSaveMeterValue()"
            type="primary"
            class="meters-modal-send-btn meters-view__modal-send-btn"
          >{{ t('meter_readings_transmit') }}</sm-button>
        </div>
      </template>
    </sm-modal>

  </div>
</template>

<i18n src="./messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { computed, reactive, ref, watch, inject } from 'vue';
import { cloneDeep, isEqual } from 'lodash';

// Types
import type { ILoginResult } from '@/@types/api/auth';
import type { IMeterInfo, ISaveMeterValuePayload } from '@/@types/api/meters';
import type { INotificationsPlugin } from '@/plugins/notifications/@types';
import type {
  IMetersCategory,
  ITransmitModalState,
  IAlertsObject,
} from './types';
import {
  COLD_WATER_RESOURSE,
  HOT_WATER_RESOURSE,
  WASTE_WATER_RESOURSE,
  ELECTRICAL_ENERGY_RESOURSE,
  SOLID_FUEL_RESOURSE,
  GAS_RESOURSE,
  DOMESTIC_GAS_RESOURSE,
} from './types';
import { IAccountsListItem } from '@/@types/components/payment';
import { IAccountingInfo } from '@/@types/api/accounting';

// Composables
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

// Components
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';
import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import AccessMeters from '@/components/illustrations/AccessMeters.vue';
import AccessMetersDeny from '@/components/illustrations/AccessMetersDeny.vue';
import SmNumberInput from '@/components/ui/form/SmNumberInput/SmNumberInput.vue';
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
import MeterCard from './MeterCard.vue';
import MeterIcon from './MeterIcon.vue';

// Styles
import '@/views/meters/style.scss';

// TODO: Переименовать константы в нормальный camelCase
// TODO: Добавить запрет перехода на страницу, если она недоступна из настроек

interface IMetersByCategory {
  [key: keyof typeof METERS_CATEGORY]: IMeterInfo[];
}

// Composable functions

const { t } = useI18n();

const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

// Data

const METERS_WATER_KEY = 'water';
const METERS_ENERGY_KEY = 'energy';
const METERS_GAS_KEY = 'gas';
const METERS_HEATING_KEY = 'heating';
const METERS_CATEGORY: IMetersCategory = {
  [METERS_WATER_KEY]: {
    title: t('water_supply'),
    icon: 'Water',
  },
  [METERS_ENERGY_KEY]: {
    title: t('electricity'),
    icon: 'Lightning',
  },
  [METERS_GAS_KEY]: {
    title: t('gas'),
    icon: 'Gas',
  },
  [METERS_HEATING_KEY]: {
    title: t('heating'),
    icon: 'Heating',
  },
};
const RESOURSES_IN_WATER_CATEGORY = [
  COLD_WATER_RESOURSE,
  HOT_WATER_RESOURSE,
  WASTE_WATER_RESOURSE,
];
const RESOURSES_IN_ENERGY_CATEGORY = [
  ELECTRICAL_ENERGY_RESOURSE,
  SOLID_FUEL_RESOURSE,
];
const RESOURSES_IN_GAS_CATEGORY = [GAS_RESOURSE, DOMESTIC_GAS_RESOURSE];
const LOCALSTORAGE_FILTERS_KEY = 'metersViewFilters';

const router = useRouter();
const store = useStore();

// Data
const isLoading = ref(false);
const accountsLoading = ref(false);
const metersIdentFilter = ref<string | null>(null);
const transmitModalState = reactive<ITransmitModalState>({
  show: false,
  loading: false,
  meter: null,
});
const accounts = ref<IAccountsListItem[]>([]);
const meters = ref<IMeterInfo[]>([]);

// Computed
const user = computed((): ILoginResult => {
  return store.getters['user/getUser'];
});

const filteredMeters = computed(() => {
  if (!metersIdentFilter.value) return meters.value;

  return meters.value?.filter((meter) => meter.Ident === metersIdentFilter.value);
});

const metersByCategory = computed<IMetersByCategory>(() => {
  const metersByCategory: IMetersByCategory = {};

  for (const key in METERS_CATEGORY) {
    metersByCategory[key] = [];
  }

  for (let i = 0; i < filteredMeters.value.length; i++) {
    const currentMeter = filteredMeters.value[i];
    const currentMeterResourse = currentMeter.Resource;

    if (RESOURSES_IN_WATER_CATEGORY.includes(currentMeterResourse)) {
      metersByCategory[METERS_WATER_KEY].push(currentMeter);
    } else if (RESOURSES_IN_ENERGY_CATEGORY.includes(currentMeterResourse)) {
      metersByCategory[METERS_ENERGY_KEY].push(currentMeter);
    } else if (RESOURSES_IN_GAS_CATEGORY.includes(currentMeterResourse)) {
      metersByCategory[METERS_GAS_KEY].push(currentMeter);
    } else {
      metersByCategory[METERS_HEATING_KEY].push(currentMeter);
    }
  }

  return metersByCategory;
});

const filteredMeterKeys = computed<(keyof typeof metersByCategory.value)[]>(() => {
  const keys = [];

  for (const key in metersByCategory.value) {
    if (!metersByCategory.value[key].length) continue;

    keys.push(key);
  }

  return keys;
});
const sendTransmitModalButtonIsDisabled = computed(() => {
  const changingMeter = transmitModalState.meter;

  if (!changingMeter) return true;

  const oldMeter = meters.value?.find((meter) => (
    meter.ID === changingMeter.ID
  )) as typeof changingMeter;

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
    value: String(changingMeterValue.Value),
    value2: String(changingMeterValue.ValueT2),
    value3: String(changingMeterValue.ValueT3),
  };
  const oldMeterFormValues = {
    value: String(oldMeterValue.Value),
    value2: String(oldMeterValue.ValueT2),
    value3: String(oldMeterValue.ValueT3),
  };

  return isEqual(changingMeterFormValues, oldMeterFormValues);
});
const numberInputOptions = computed(() => {
  const meter = transmitModalState.meter;

  if (!meter) return {};

  const minimumValue = '0';
  const maximumValue = '9'.repeat(meter.NumberOfIntegerPart);
  const decimalPlaces = String(meter.NumberOfDecimalPlaces);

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
  };
});

watch(metersIdentFilter, (value) => {
  setLocalStorageFilter('metersIdentFilter', value);
});

// Methods
const getAccountingInfo = async () => {
  try {
    isLoading.value = true;

    const result = await store.dispatch('accounting/fetchInfo');

    const uniqueAccounts = new Set<string>();
    accounts.value = result.Data.reduce<IAccountingInfo[]>((acc, { IsClosed, Address, ...account }) => {
      const uniqueAccountsExist = !IsClosed && !uniqueAccounts.has(Address);

      if (uniqueAccountsExist) {
        uniqueAccounts.add(Address);
        acc.push({
          id: account.AccountID,
          title: Address,
          ident: account.Ident,
          date: account.DebtActualDate,
          address: Address,
          organization: account.CompanyName,
          cost: account.Sum,
          sumFine: account.SumFine,
          isChecked: false,
          value: account.Ident,
          subtitle: `${account.Ident} (${account.AccountType})`,
        });
      }

      return acc;
    }, []);
  } catch (error) {
    console.error('Error fetching accounting info:', error);
  } finally {
    isLoading.value = false;
  }
};

const getMeters = async () => {
  try {
    isLoading.value = true;

    const result = await store.dispatch('meters/fetchList');
    const allowAccountsIdents = accounts.value.map((account: IAccountsListItem) => (
      account.value
    ));

    meters.value = result.filter((meter: IMeterInfo) => (
      allowAccountsIdents.includes(meter.Ident)
    ));
  } finally {
    isLoading.value = false;
  }
}

const initPage = () => {
  try {
    getAccountingInfo();
  } finally {
    getMeters();
  }

  metersIdentFilter.value = getLocalStorageFilter('metersIdentFilter') || null;
}

async function handleSaveMeterValue() {
  const meter = transmitModalState.meter;

  if (!meter || sendTransmitModalButtonIsDisabled.value) {
    return;
  }

  transmitModalState.loading = true;

  const tariffNumber = meter.TariffNumberInt;
  const meterValue = meter.Values[0];
  const payload: ISaveMeterValuePayload = {
    MeterId: meter.ID,
    Value: meterValue.Value,
  };

  if (tariffNumber > 1) payload.ValueT2 = meterValue.ValueT2;
  if (tariffNumber > 2) payload.ValueT3 = meterValue.ValueT3;

  await sendRequestWithAlerts(
    async () => {
      await store.dispatch('meters/saveMeterValue', payload);
      await store.dispatch('meters/fetchList');
    },
    {
      defaultSuccessMessage: t('succses_save_meter_value'),
      defaultErrorMessage: t('error_save_meter_value'),
    },
  );

  transmitModalState.show = false;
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

function onOpenTransmitModal(meter: IMeterInfo) {
  transmitModalState.meter = cloneDeep(meter);
  transmitModalState.show = true;
}

function onRedirectToInfoPage() {
  router.push({ name: 'MetersInfo' });
}

function onOpenDetailedMeterInfo(meterId: IMeterInfo['ID']) {
  router.push({ name: 'MeterInfo', params: { id: meterId } });
}

function onApply() {
  router.push({ name: 'NewRequest' })
}

function setLocalStorageFilter(key: string, value: unknown) {
  const oldFiltersValue = JSON.parse(
    localStorage.getItem(LOCALSTORAGE_FILTERS_KEY) || '{}',
  );
  const updateFiltersValue = { ...oldFiltersValue, [key]: value };

  localStorage.setItem(
    LOCALSTORAGE_FILTERS_KEY,
    JSON.stringify(updateFiltersValue),
  );
}

function getLocalStorageFilter(
  key: string | undefined = undefined,
): undefined | any {
  const filters = JSON.parse(
    localStorage.getItem(LOCALSTORAGE_FILTERS_KEY) || '{}',
  );

  if (key) {
    if (!(key in filters)) return undefined;

    return filters[key];
  }

  return filters;
}

// Hooks

// Created
initPage();
</script>
