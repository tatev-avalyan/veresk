<template>
  <div class="lists">
    <h2 class="uikit__title">Обычный список</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/SmList</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <SmList
        :header="{  // Заголовок списка (Не обязательный)
          title: 'Заголовок',
          subtitle: 'Подзаголовок'
        }"
        :list="[ // Массив списка (Обязательный)
          {
            title: 'Название',
            subtitle: 'Подзаголовок'
          }
        ]"
        showHeader // Флаг "Отображать заголовок" (По-умолчанию: false. Не обязательный)
        showFooter // Флаг "Отображать подвал" (По-умолчанию: false. Не обязательный)
        @footer-click="clickFooterHandler" // Событие клика по кнопке в подвале
      >
        <template #header="{ header }"> // Слот Header
          \{\{ header.title \}\}
        </template>

        <template #default="{ item }"> // Слот Default
          Item \{{ item.title }\}
        </template>

        <template #footer>Позвал</template> // Слот Footer
      </SmList>
    `}}</pre>

    <!-- <p class="uikit__prop uikit__prop--center">Кликните, чтобы скопировать</p> -->
    <div class="lists__row">
      <div class="lists__column">
        <p class="lists__name">Обычный список</p>
        <div class="lists__wrapper">
          <SmList :list="regularList" />
        </div>
      </div>

      <div class="lists__column">
        <p class="lists__name">Заголовки в элементах списка</p>
        <div class="lists__wrapper">
          <SmList :list="itemsTitlesList" />
        </div>
      </div>

      <div class="lists__column">
        <p class="lists__name">Список с заголовком и футером</p>
        <div class="lists__wrapper">
          <SmList
            :header="headerOfFullList"
            :list="itemsTitlesList"
            showHeader
            showFooter
            @footer-click="onFooterClick"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { IItemsTitlesList, IListHeader } from '@/views/uiKit/ListsView/types'
import '@/views/uiKit/ListsView/style.scss'

import SmList from '@/components/ui/SmList/SmList.vue'

const regularList: string[] = ['Item 1', 'Item 2', 'Item ...', 'Item N']

const itemsTitlesList: IItemsTitlesList[] = [
  {
    title: 'Item 1',
    subtitle: 'Subtitle 1'
  },
  {
    title: 'Item 2',
    subtitle: 'Subtitle 2'
  },
  {
    title: 'Item ...',
    subtitle: 'Subtitle ...'
  },
  {
    title: 'Item N',
    subtitle: 'Sutitle N'
  },
]

const headerOfFullList: IListHeader = {
  title: 'Title of the list',
  subtitle: 'Subtitle'
}

const onFooterClick = () => {
  console.log('onFooterClick: Tada!')
}
</script>