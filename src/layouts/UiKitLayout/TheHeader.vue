<template>
  <header>
    <nav>
      <router-link :to="{ name: 'Home' }">Главная</router-link> | 
      Разделы:
      <template
        v-for="(item, i) in menu"
        :key="`menu-item-${i}`"
      >
        <router-link :to="{ name: item.routeName }">
          {{ item.title }}
        </router-link> 
        {{ (i < menu.length - 1) ? '| ' : '' }}
      </template>
    </nav>
  </header>
</template>

<script lang="ts" setup>
interface IMenuItem {
  routeName: string
  title: string
}

const menu: IMenuItem[] = [
  {
    routeName: 'UiKit.Colors',
    title: 'Цветовая система'
  },
  {
    routeName: 'UiKit.Typography',
    title: 'Типографика'
  },
  {
    routeName: 'UiKit.Buttons',
    title: 'Кнопки'
  },
  {
    routeName: 'UiKit.Icons',
    title: 'Иконки'
  },
  {
    routeName: 'UiKit.Badges',
    title: 'Баджи и ярлыки'
  },
  {
    routeName: 'UiKit.Lists',
    title: 'Списки'
  },
  {
    routeName: 'UiKit.Cards',
    title: 'Карточки'
  },
  {
    routeName: 'UiKit.Forms',
    title: 'Формы'
  },
  {
    routeName: 'UiKit.Chat',
    title: 'Чат'
  },
  {
    routeName: 'UiKit.Other',
    title: 'Разное'
  },
]
</script>