<template>
  <div class="typography">
    <h2 class="uikit__title">Шрифт "Montserrat"</h2>
    <p class="uikit__prop">
      Расположение: <code>/src/assets/fonts/montserrat</code>
    </p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{
      `
      .title {
        @include text-h0();
      }
      `
    }}</pre>

    <p class="uikit__prop uikit__prop--center">
      Кликните на ячейку "Использование", чтобы скопировать
    </p>

    <div class="typography__grid">
      <!-- <div class="typography__header"> -->
      <div class="typography__title">Стиль</div>
      <div class="typography__title">Начертание</div>
      <div class="typography__title">Размер (px)</div>
      <div class="typography__title">Line height (px)</div>
      <div class="typography__title">Пример</div>
      <div class="typography__title">Использование</div>
      <!-- </div> -->

      <!-- class="typography__item" -->
      <template v-for="(item, i) in items" :key="`item-${i}`">
        <div class="typography__name" :class="item.class">{{ item.name }}</div>
        <div class="typography__style">{{ item.style }}</div>
        <div class="typography__size">{{ item.size }}</div>
        <div class="typography__line-height">{{ item.lineHeight }}</div>
        <div class="typography__example" :class="item.class">
          {{ item.example }}
        </div>
        <div class="typography__using" @click="copyCode(item)">
          <code class="uikit__code">{{
            `
                @include ${item.class};
              `
          }}</code>
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IItem } from '@/views/uiKit/TypographyView/types';
import '@/views/uiKit/TypographyView/style.scss';

import { copy } from '@/utils/clipboard';

const items: IItem[] = [
  {
    name: 'h0',
    style: 'Bold',
    size: 38,
    lineHeight: 46,
    class: 'text-h0',
    example: 'Маркетинговые заголовки',
  },
  {
    name: 'h1',
    style: 'Bold',
    size: 25,
    lineHeight: 32,
    class: 'text-h1',
    example: 'Заголовки для основных разделов',
  },
  {
    name: 'h2',
    style: 'SemiBold',
    size: 22,
    lineHeight: 24,
    class: 'text-h2',
    example: 'Заголовки групп карточек, блоков, крупных карточек',
  },
  {
    name: 'h3',
    style: 'Bold',
    size: 17,
    lineHeight: 24,
    class: 'text-h3',
    example: 'Еще вариант заголовков',
  },
  {
    name: 'Main web',
    style: 'Regular',
    size: 17,
    lineHeight: 23,
    class: 'text-main',
    example:
      'Основной текст для веба. Ежемесячно передавайте показания прибора учета (в том числе в случае истечения интервала между поверками).',
  },
  {
    name: 'Mini',
    style: 'Regular',
    size: 15,
    lineHeight: 18,
    class: 'text-mini',
    example:
      'Второстепенный текст, предупреждения об ошибках под полями ввода, пояснения под пунктами основного текста и т.д.',
  },
  {
    name: 'Micro',
    style: 'Regular',
    size: 13,
    lineHeight: 16,
    class: 'text-micro',
    example: 'Третьестепенный текст',
  },
  {
    name: 'Sub Main',
    style: 'Bold',
    size: 17,
    lineHeight: 20,
    class: 'text-sub-main',
    example: 'Подзаголовки для веба',
  },
  {
    name: 'BTN Main',
    style: 'SemiBold',
    size: 17,
    lineHeight: 20,
    class: 'text-btn-main',
    example: 'Тест для кнопки',
  },
  {
    name: 'BTN Mini',
    style: 'SemiBold',
    size: 13,
    lineHeight: 16,
    class: 'text-btn-mini',
    example: 'Тест поменьше для кнопки',
  },
];

const copyCode = (item: IItem): void => {
  copy(`@include ${item.class};`);
};
</script>
