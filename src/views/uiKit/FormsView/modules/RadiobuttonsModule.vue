<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Радиокнопка</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/form/TheRadiobutton</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <TheRadiobutton
        v-model="false"
        size="small"
        label="Label"
        :data-value="Value"
        :disabled="false"
        :tab-index="0"
        aria-labelledby="radiobutton-name"
      />
    ` }}</pre>

    <div class="form-controls">
      <div 
        v-for="(item, i) in list"
        :key="`radiobuttons-${i}`"
        class="form-controls__column"
      >
        <h3 class="uikit__subtitle">{{ item.name }}</h3>
        <TheRadiobutton
          v-model="item.model"
          :size="item.size"
          :label="item.label"
          :data-value="item.dataValue"
          :disabled="item.disabled"
        />
      </div>
    </div>
  </section>

  <section class="uikit__section">
    <h2 class="uikit__title">Набор радиокнопок</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/form/TheRadioset</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <TheRadioset
        :list=[
          {
            model: false,
            dataValue: 'Value',
            label: 'Label',
            disabled: false,
            tabIndex: 0,
            ariaLabelledby: 'radiobutton-name'
          }
        ]
        size="small"
      />
    ` }}</pre>

    <div class="form-controls">
      <div class="form-controls__column">
        <TheRadioset
          :list="radiosetList"
          @updated="onRadio($event)"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { IRadioProps, IRadiosetProps } from '@/views/uiKit/FormsView/@types'

import { ref } from 'vue'

import TheRadiobutton from '@/components/ui/form/TheRadiobutton/TheRadiobutton.vue'
import TheRadioset from '@/components/ui/form/TheRadioset/TheRadioset.vue'

const list = ref<IRadioProps[]>([
  {
    name: 'Простой Small',
    model: false,
    size: 'small',
    label: 'Simple small type',
    dataValue: '1'
  },
  {
    name: 'Простой Big',
    model: false,
    size: 'big',
    label: 'Simple big type',
    dataValue: '2'
  },
  {
    name: 'Большой без label',
    model: false,
    size: 'big',
    label: '',
    dataValue: '3'
  },
  {
    name: 'Отключенный',
    model: true,
    size: 'small',
    label: 'Отключенный',
    dataValue: '4',
    disabled: true
  },
])

const radiosetList = ref<IRadiosetProps[]>([
  {
    model: false,
    dataValue: '1',
    label: 'Label 1'
  },
  {
    model: false,
    dataValue: '2',
    label: 'Label 2'
  },
  {
    model: false,
    dataValue: '3',
    label: 'Label 3'
  },
  {
    model: false,
    dataValue: '4',
    label: 'Disabled',
    disabled: true
  },
])

const onRadio = (event: IRadiosetProps[]): void => {
  console.log('event:', event)
  radiosetList.value = event
}
</script>