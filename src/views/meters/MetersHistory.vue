<template>
  <sm-loader v-if="isLoadingPage" />
  <template v-else>
    <sm-breadcrumbs :items="breadcrumbs" />

    <sm-page-header :title="t('meters_history_title')" />

    <div
      v-if="metersData.length"
      class="meters-history"
    >
      <div class="page-block">
        <div class="page-block-row">
          <!-- <the-datepicker
            v-if="isDatepickerShow"
            ref="datepickerComponent"
            v-model="metersPeriodValue"
            :max-date="currentDate"
            :label="t('meters_history_period_placeholder')"
            range
            @close="handleCloseDatepicker"
            @clear="handleClearDatepicker"
          /> -->
          <sm-datepicker-range
            v-if="isDatepickerShow"
            v-model="metersPeriodValue"
            :label="t('meters_history_period_placeholder')"
            :max-date="currentDate"
            :columns="3"
            cancelable
          />
          <sm-select
            v-else
            v-model="metersPeriodSelected"
            :options="metersPeriodOptions"
            :label="t('meters_history_period_placeholder')"
          >
            <template #anotherPeriod="{ item }">
              <div class="select__item-content">
                <div class="select__item-title-wrapper">
                  <p class="select__item-title">{{ item.title }}</p>
                  <sm-icon
                    name="ChevronRight"
                    class="select__item-icon"
                  />
                </div>
              </div>
            </template>
          </sm-select>
        </div>
      </div>

      <div class="page-block">
        <sm-chart
          height="335px"
          :key="refreshChart"
          :chart-options="chartOptions"
          :chart-series="chartSeries"
        />
      </div>

      <div class="page-block">
        <h2 class="page-block-title">{{ t('all_meter_readings') }}</h2>
        <the-table
          :header="table.header"
          :body="table.body"
          class="history-custom-table"
        />
      </div>
    </div>

    <div v-else-if="!metersData.length">
      <div class="meters-history-no-data-wrapper">
        <div class="page-block-row">
          <sm-select
            v-model="metersPeriodSelected"
            :options="metersPeriodOptions"
            :label="t('meters_history_period_placeholder')"
            disabled
          />
        </div>

        <sm-no-data
          :title="t('no_history_title')"
          class="meters-history-no-data"
        >

          <template #icon>
            <access-history-no-data />
          </template>
        </sm-no-data>
      </div>
    </div>

    <div v-else-if="isShowErrorsContent">
      <div class="meters-history-no-data-wrapper">
        <div class="page-block-row">
          <sm-select
            v-model="metersPeriodSelected"
            :options="metersPeriodOptions"
            :label="t('meters_history_period_placeholder')"
            disabled
          />
        </div>
        <div class="page-block-row">
          <sm-no-data
            :title="t('no_history_title')"
            class="meters-history-no-data"
          >

            <template #icon>
              <access-history-deny />
            </template>

            <template #text>
              <p>
                {{ t('no_history_text') }}
                <a
                  href="#"
                  class="meters-history-no-data__link"
                >{{
                  t('no_history_text_support_team')
                }}</a>
              </p>
            </template>
          </sm-no-data>
        </div>
      </div>
    </div>
  </template>
</template>

<i18n src="./messages.json"></i18n>

<script lang="ts" setup>
import { ref, computed, watch, onMounted, inject } from 'vue';

import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useStore } from 'vuex';
import { useMeters } from '@/composables/meters';

import {
  dateFromString,
  getCurrentWeekPeriod,
  getCurrentMonthPeriod,
  getCurrentYearPeriod,
  getYearPeriod,
  daysInPeriod,
  formatDate,
} from '@/utils/dateService';

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
// import TheDatepicker from '@/components/ui/form/TheDatepicker/TheDatepicker.vue';
import SmChart from '@/components/common/SmChart/SmChart.vue';
import TheTable from '@/components/ui/TheTable/TheTable.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import AccessHistoryDeny from '@/components/illustrations/AccessHistoryDeny.vue';
import AccessHistoryNoData from '@/components/illustrations/AccessHistoryNoData.vue';
import SmDatepickerRange from '@/components/ui/form/SmDatepickerRange/SmDatepickerRange.vue';

import type { IMeter } from '@/@types/api/meters';
import { IBreadcrumbsItem } from '@/@types/components/ui/breadcrumbs';
import { RouteRecordRaw } from 'vue-router';
import { DatepickerRangeModelValue } from '@/@types/components/ui/forms';

import '@/views/meters/style.scss';

const $route = useRoute();
const $store = useStore();
const { t } = useI18n();
const dayjs: any = inject('dayjs');

interface IMetersData {
  [key: string]: string;
}

// [START] Variables
const { fetchMeterValues } = useMeters();
const xAxisChartData = ref<number[]>([]);
const metersPeriodSelected = ref<string>('year');
const metersPeriodValue = ref<DatepickerRangeModelValue>(getYearPeriod());
const datepickerComponent = ref();
const isDatepickerShow = ref(false);
const isLoadingPage = ref(false);
const metersData = ref<IMetersData[] | []>([]);
const refreshChart = ref(0);
const isShowErrorsContent = ref(false);
const currentDate = ref(new Date());
// [END] Variables

// [START] Computed
const metersId = computed(() => $route.params?.id as string);

const uniqueNum = computed(() => $route.query?.uniqueNum as string);

const currentMeter = computed(
  (): IMeter =>
    $store.state.meters.meters.find(
      (item: IMeter) => item.UniqueNum === uniqueNum.value,
    ),
);

const units = computed((): string => {
  return currentMeter.value?.Units || '';
});

const resource = computed((): string => {
  return currentMeter.value?.Resource || '';
});

const startValue = computed(() => {
  return currentMeter.value?.StartValue as number;
});

const breadcrumbs = computed((): IBreadcrumbsItem[] => [
  { text: t('meter_readings'), route: { name: 'Meters' } as RouteRecordRaw },
  {
    text: `${t('meter')}: ${resource.value}`,
    route: {
      name: 'MeterInfo',
      params: { id: metersId.value },
    },
  },
  {
    text: t('meters_history_title'),
  },
]);

const daysInSelectedPeriod = computed((): number => {
  if (!metersPeriodValue.value) return 0

  return daysInPeriod(metersPeriodValue.value.start, metersPeriodValue.value.end);
});

const xAxisFormat = computed((): string => {
  return daysInSelectedPeriod.value <= 31 ? 'dd MMM' : 'MMM';
});

const metersPeriodOptions = computed(() => {
  return [
    {
      title: t('meters_history_current_week'),
      keyPropName: getCurrentWeekPeriod(),
      value: 'currentWeek',
    },
    {
      title: t('meters_history_current_month'),
      keyPropName: getCurrentMonthPeriod(),
      value: 'currentMonth',
    },
    {
      title: t('meters_history_year_start'),
      keyPropName: getCurrentYearPeriod(),
      value: 'currentYear',
    },
    {
      title: t('meters_history_year'),
      keyPropName: getYearPeriod(),
      value: 'year',
    },
    {
      title: t('meters_history_set_another_period'),
      value: 'anotherPeriod',
    },
  ];
});

const chartSeries = computed(() => {
  return [
    {
      name: t('meter_readings'),
      data: filteredMetersDataValues.value,
    },
  ];
});

const isTooltipEnabled = computed((): boolean => {
  return xAxisChartData.value.length > 0;
});

const filteredMetersData = computed((): IMetersData[] => {
  let filteredData: any[] = []

  if (metersPeriodValue.value) {
    const dateStart = dayjs(metersPeriodValue.value.start, 'DD.MM.YYYY')
    const dateEnd = dayjs(metersPeriodValue.value.end, 'DD.MM.YYYY')

    filteredData = metersData.value.filter(
      (item: any) => {
        const datePeriod = dayjs(item.period, 'DD.MM.YYYY')

        return (
          metersPeriodValue.value.start &&
          metersPeriodValue.value.end &&
          // Если дата item больше или равно start
          datePeriod.isSameOrAfter(dateStart, 'day') &&
          // Если дата item меньше или равно end
          datePeriod.isSameOrBefore(dateEnd, 'day')
        )
      });
  }

  return metersPeriodValue.value ? filteredData : metersData.value;
});

const acceptedValuesPeriod = computed(() =>
  filteredMetersData.value.filter((item) => item.kind === 'Учтено'),
);

const filteredMetersDataValues = computed(() => {
  console.log('acceptedValuesPeriod.value:', acceptedValuesPeriod.value);
  return acceptedValuesPeriod.value.length >= 2
    ? acceptedValuesPeriod.value.map((item: IMetersData) => Number(item.value))
    : [];
});

const table = computed(() => {
  const mainBodyData = filteredMetersData.value.map((item) => {
    const keys = Object.keys(item);
    const bodyCellData = keys.map((key, index) => {
      if (index === keys.length - 1) {
        return {
          title: item[key],
          alias: key,
          align: 'right',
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

  const initialBodyData = [
    [
      {
        title: '',
        alias: 'period',
        align: 'left',
      },
      {
        title: startValue.value,
        alias: 'value',
        align: 'left',
      },
      {
        title: 'Начальные',
        alias: 'kind',
        align: 'right',
      },
    ],
  ];

  const body = [...mainBodyData, ...initialBodyData];

  const table = {
    header: [
      {
        title: t('meters_history_date'),
        alias: 'date',
      },
      {
        title: t('meters_history_meter_reading'),
        alias: 'value',
      },
      {
        title: t('meters_history_status'),
        alias: 'kind',
        align: 'right',
      },
    ],
    body: body,
  };

  return table;
});

const chartOptions = computed(() => {
  return {
    chartType: 'line',
    subtitle: {
      text: units.value,
      align: 'right',
      margin: 10,
      offsetX: -20,
      offsetY: 0,
      style: {
        fontSize: '15px',
        fontWeight: 400,
        fontFamily: 'Montserrat',
        color: onBdAdditional.value,
      },
    },
    xaxis: {
      categories: xAxisChartData,
      type: 'datetime',
      labels: {
        format: xAxisFormat.value,
        style: {
          fontSize: '15px',
          fontWeight: 400,
          fontFamily: 'Montserrat',
          colors: onBgLabelColor.value,
        },
      },
      axisTicks: {
        show: true,
        color: borderColor.value,
        offsetX: 0,
      },
      axisBorder: {
        show: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      opposite: true,
      labels: {
        formatter: (value: number) => {
          return value?.toFixed(4);
        },
        style: {
          fontSize: '15px',
          fontWeight: 400,
          fontFamily: 'Montserrat',
          colors: onBgLabelColor.value,
        },
      },
    },
    colors: [primaryColor.value],
    legend: {
      show: false,
    },
    grid: {
      show: true,
      borderColor: borderColor.value,
    },
    stroke: {
      width: 3,
    },
    tooltip: {
      enabled: isTooltipEnabled.value,
      style: {
        fontSize: '15px',
        fontWeight: 500,
        fontFamily: 'Montserrat',
        colors: onBgLabelColor.value,
      },
      x: {
        format: 'dd.MM.yyyy',
        formatter: (value: Date) => formatDate(new Date(value)),
      },
    },
    markers: {
      colors: [onAccentColor.value],
      strokeColors: [brand1Color.value],
      strokeWidth: [4],
    },
  };
});

const appElement = computed(
  // () => document.querySelector('.app-wrapper') as HTMLElement,
  () => document.documentElement as HTMLElement,
);

const onBgLabelColor = computed((): string =>
  getComputedStyle(appElement.value).getPropertyValue('--Label'),
);

const primaryColor = computed((): string =>
  getComputedStyle(appElement.value).getPropertyValue('--Primary'),
);

const borderColor = computed((): string =>
  getComputedStyle(appElement.value).getPropertyValue('--Border'),
);

const onAccentColor = computed((): string =>
  getComputedStyle(appElement.value).getPropertyValue('--OnAccent'),
);

const brand1Color = computed((): string =>
  getComputedStyle(appElement.value).getPropertyValue('--Brand1'),
);

const onBdAdditional = computed((): string =>
  getComputedStyle(appElement.value).getPropertyValue('--Additional'),
);

// [END] Computed

// [START] Watch
watch(
  () => metersPeriodSelected.value,
  (val: string) => {
    if (
      metersPeriodSelected.value &&
      metersPeriodSelected.value === 'anotherPeriod'
    ) {
      isDatepickerShow.value = true;
    } else {
      isDatepickerShow.value = false;
    }

    if (!val) {
      metersPeriodValue.value = null;
    }

    switch (val) {
      case 'currentWeek':
        return (metersPeriodValue.value = getCurrentWeekPeriod());
      case 'currentMonth':
        return (metersPeriodValue.value = getCurrentMonthPeriod());
      case 'currentYear':
        return (metersPeriodValue.value = getCurrentYearPeriod());
      case 'year':
        return (metersPeriodValue.value = getYearPeriod());
      case 'anotherPeriod':
        return (metersPeriodValue.value = null);
    }
  },
);

watch(
  () => filteredMetersData.value,
  () => {
    updateMeterPeriod();
  },
);

watch(
  () => isDatepickerShow.value,
  (val: boolean) => {
    if (!val && metersPeriodSelected.value === 'anotherPeriod') {
      metersPeriodSelected.value = '';
    }
  },
);

watch(
  () => datepickerComponent.value,
  () => {
    if (datepickerComponent.value) {
      datepickerComponent.value.datepicker.openMenu();
    }
  },
);

watch(
  () => xAxisChartData.value,
  (newVal, oldVal) => {
    if (newVal && newVal !== oldVal) {
      refreshChart.value++;
    }
  },
  { immediate: true },
);
// [END] Watch

// [START] Hooks
onMounted(() => {
  getMeterValues();
});
// [END] Hooks

// [START] Methods
const updateMeterPeriod = (): void => {
  xAxisChartData.value = acceptedValuesPeriod.value
    .map((item: any) => item.period)
    .map((item: string) => dateFromString(item).getTime());

  refreshChart.value++;
};

// const handleCloseDatepicker = (): void => {
//   if (!metersPeriodValue.value) {
//     metersPeriodSelected.value === '';
//     isDatepickerShow.value = false;
//   }
// };

// const handleClearDatepicker = (): void => {
//   isDatepickerShow.value = false;
// };

const getMeterValues = async () => {
  try {
    isLoadingPage.value = true;

    const { Data: data } = await fetchMeterValues(uniqueNum.value);

    metersData.value = data.map((item: any) => {
      const { Period: period, Value: value, Kind: kind } = item;

      return {
        period,
        value,
        kind,
      };
    });

    if (!metersData.value.length) return;

    updateMeterPeriod();
  } catch (error) {
    isShowErrorsContent.value = true;
  } finally {
    isLoadingPage.value = false;
  }
};

const changeTitle = () => {
  console.log('--- MetersHistory: changeTitle ---');
  console.log('document.title:', document.title);
  if (currentMeter.value?.CustomName) {
    console.log('currentMeter:', currentMeter);
    document.title = document.title.replace(/_meterName_/, `${currentMeter.value.CustomName}`);
  }
}

// [END] Methods

// Hooks

onMounted(() => {
  // nextTick(() => {
  changeTitle()
  // })
})
</script>
