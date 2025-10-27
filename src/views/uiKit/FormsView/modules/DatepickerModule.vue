<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Датапикер</h2>
    <p class="uikit__prop">
      Расположение: <code>/src/components/ui/TheDatepicker</code>
    </p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{
      `
      <TheDatepicker
        v-model="model" // Обязательный. По-умолчанию: null
        :label="label" // Не обязательный. По-умолчанию: null
        :range="range" // Не обязательный. По-умолчанию: false
        :clearable="props.clearable" // Не обязательный. По-умолчанию: true
        :placeholder="props.placeholder" // Не обязательный. По-умолчанию: null
        :disabled="props.disabled" // Не обязательный. По-умолчанию: false
        :readonly="props.readonly" // Не обязательный. По-умолчанию: false
        :required="props.required" // Не обязательный. По-умолчанию: false
        :state="props.state" // Не обязательный. По-умолчанию: null
        :locale="props.locale" // Не обязательный. По-умолчанию: 'ru'
        :format="props.format" // Не обязательный. По-умолчанию: "dd.MM.yyyy"
      />
    `
    }}</pre>

    <div class="form-controls">
      <div class="form-controls__column">
        <SmDatepicker
          v-model="value"
          label="Дата рождения"
          :max-date="maxDate"
          manual-input
          cancelable
        />
      </div>

      <div class="form-controls__column">
        <SmDatepickerRange
          v-model="valueRange"
          label="Период потребления"
          :max-date="maxDate"
          cancelable
          :columns="3"
        />
      </div>
    </div>
  </section>
</template>

<script
  lang="ts"
  setup
>
import { ref } from 'vue';
import SmDatepicker from '@/components/ui/form/SmDatepicker/SmDatepicker.vue';
import SmDatepickerRange from '@/components/ui/form/SmDatepickerRange/SmDatepickerRange.vue';
import '../style.scss';

const value = ref(null);
const valueRange = ref({
  start: '',
  end: ''
});
const maxDate = new Date();
</script>
