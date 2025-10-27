<template>
  <h2 class="uikit__title">Сегментированные кнопки</h2>

  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/SegmentedButton</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <SegmentedButton
      v-model="modelValue" // Значение модели (Обязательный)
      native-type="button" // Нативный тип кнопки: 'submit' || 'button' (По-умолчанию: 'button'. Не обязательный)
      disabled // Неактивная (По-умолчанию: false. Не обязательный)
      loading // Состояние загрузки (По-умолчанию: false. Не обязательный)
      type="middle" // Тип: 'left' || 'middle' || 'right' (Обязательный)
      title="Подсказка" // Текст подсказки при наведении (Не обязательный)
      tab-index="0" // Порядок при табуляции по элементам (По-умолчанию: 0. Не обязательный)
      aria-label="" // Название кнопки для доступности (Не обязательный)
    >
      Disabled loading // Слот default
    </SegmentedButton>
  ` }}</pre>

  <div class="buttons__grid">
    <template
      v-for="(segmentedButton, i) in segmentedButtons"
      :key="`segemnted-button-${i}`"
    >
      <div class="buttons__cell">
        <p class="buttons__cell-title">{{ segmentedButton.content }}</p>
        <SegmentedButton
          v-model="segmentedButton.value"
          :type="getType(i)"
        >
          <sm-icon
            name="Check"
            size="24"
          />
          {{ segmentedButton.content }}
        </SegmentedButton>
      </div>
    </template>

    <div class="buttons__cell">
      <p class="buttons__cell-title">Middle disabled</p>
      <SegmentedButton
        v-model="segmentedButtons[1].value"
        type="middle"
        disabled
      >
        <sm-icon
          name="Check"
          size="24"
        />
        Label
      </SegmentedButton>
    </div>
  </div>

  <br />

  <h2 class="uikit__title">Набор сегментированных кнопок</h2>

  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/SegmentedButtonsSet</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <SegmentedButtonsSet
      :items="{
        content: 'Content', // Содержание кнопки (Не обязательный)
        value: false // Значение состояния (По-умолчанию: false. Обязательный)
      }"
    >
      <template v-slot="{ item }"> // Слот default
        <sm-icon name="Check"/>\{\{ item.content \}\}
      </template>
    </SegmentedButtonsSet>
  ` }}</pre>

  <div class="buttons__group">
    <div class="buttons__cell">
      <p class="buttons__cell-title">All</p>
      <SegmentedButtonSet
        :items="segmentedButtons"
        @click="onSegmentedButtonsSetClick($event)"
      >
        <template v-slot="{ item }">
          <sm-icon name="Check" />{{ item.content }}
        </template>
      </SegmentedButtonSet>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IItem, ISegmentedButtonSetClickEmitProps } from '@/@types/segmentedButton'

import { ref } from 'vue';

import SegmentedButton from '@/components/ui/buttons/SegmentedButton/SegmentedButton.vue'
import SegmentedButtonSet from '@/components/ui/buttons/SegmentedButton/SegmentedButtonSet.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

const segmentedButtons = ref<IItem[]>([
  {
    content: `Left`,
    value: false,
  },
  {
    content: `Middle`,
    value: false,
  },
  {
    content: `Right`,
    value: false,
  },
])

const getType = (index: number): string => {
  if (index === 0) {
    return 'left'
  }

  if (index === segmentedButtons.value.length - 1) {
    return 'right'
  }

  return 'middle'
}

const onSegmentedButtonsSetClick = ({ index, item }: ISegmentedButtonSetClickEmitProps) => {
  segmentedButtons.value[index].value = item.value
}
</script>