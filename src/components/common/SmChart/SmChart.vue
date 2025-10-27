<template>
  <vue-apex-charts
    :height="props.height"
    :options="chartOptions"
    :series="props.chartSeries"
  ></vue-apex-charts>
</template>

<script lang="ts" setup>
import '@/components/common/SmChart/style.scss';

import VueApexCharts from 'vue3-apexcharts';

import { ref, computed } from 'vue';

// [START] Props
const props = withDefaults(
  defineProps<{
    height?: string;
    chartSeries: any;
    chartOptions: any;
  }>(),
  {
    height: '335px',
    chartOptions: {},
    chartSeries: {},
  },
);
// [END] Props

// [START] Variables
const chartOptionsDefault = ref({
  chart: {
    background: 'transparent',
    toolbar: {
      show: false,
    },
    locales: [
      {
        name: 'ru',
        options: {
          shortMonths: [
            'янв',
            'фев',
            'март',
            'апр',
            'май',
            'июнь',
            'июль',
            'авг',
            'сен',
            'окт',
            'ноя',
            'дек',
          ],
        },
      },
      {
        name: 'en',
        options: {
          shortMonths: [
            'jan',
            'feb',
            'mar',
            'apr',
            'may',
            'june',
            'july',
            'aug',
            'sep',
            'oct',
            'nov',
            'dec',
          ],
        },
      },
    ],
    defaultLocale: localStorage.getItem('language'),
  },
});
// [END] Variables

// [START] Computed
const chartOptions = computed(() => {
  return Object.assign(chartOptionsDefault.value, props.chartOptions);
});
// [END] Computed
</script>
