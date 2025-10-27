<template>
  <div class="colors">
    <p class="uikit__prop">Расположение: <code>/src/assets/scss/_variables.scss</code></p>

    <p class="uikit__prop uikit__prop--center">Кликните на цвет, чтобы скопировать</p>

    <div class="colors__row">
      <div class="colors__column">
        <div class="colors__grid">
          <div class="colors__cell colors__cell--header">
            <p class="colors__variable-name">Название переменной</p>
          </div>
          <div class="colors__cell colors__cell--header">
            <p class="colors__variable-parent-name">Значение</p>
          </div>
          <div class="colors__cell colors__cell--header">
            <p>Демо</p>
          </div>

          <template
            v-for="(color, index) in colors"
            :key="`color-${index}`"
          >
            <div
              class="colors__cell"
              :class="{ 'colors__cell--active': activeColorName === index }"
            >
              <p>--{{ index }}</p>
            </div>
            <div class="colors__cell">
              <p class="colors__variable-parent-name">
                {{ color }}
              </p>
            </div>
            <div class="colors__cell">
              <div
                class="colors__color"
                :style="{ '--c-color': `var(--${index as string})` }"
                @click="copyCode(index as string)"
              ></div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { ref } from 'vue'
import { copy } from '@/utils/clipboard'
import { useThemeColors } from '@/composables/useThemeColors';

import '@/views/uiKit/ColorsView/style.scss'

const colors = useThemeColors();

const activeColorName = ref<string>('')

const copyCode = (varName: string): void => {
  copy(`var(--${varName})`)
}
</script>