<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Таблицы</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/TheTable</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <TheTable 
        :header="customTable.header"
        :body="customTable.body"
        :style="{
          maxWidth: '600px'
        }"
      >
        <template #body(points)="{ item }"> // body - название слота, points - алиас столбца
          // Возвращаемые параметры: 
          // item.cell - содержание ячейки, 
          // index - ее индекс в цикле ячеек
          // rowIndex - индекс в цикле строк
          <span
            class="others__table-point"
            :class="(Array.from(item.cell.title)[0] === '+') 
              ? 'others__table-point--incoming'
              : 'others__table-point--expense'
            "
          >
            <sm-icon
              name="Veresk"
              class="others__table-point-icon"
            />
            \{\{ item.cell.title \}\}
          </span>
        </template>
      </TheTable>
    ` }}</pre>

    <div class="others__content others__content--table">
      <div class="others__column">
        <h3 class="uikit__subtitle">Простая таблица</h3>
        <TheTable
          :header="table.header"
          :body="table.body"
        >
        </TheTable>
      </div>
      <div class="others__column">
        <h3 class="uikit__subtitle">Кастомная таблица</h3>
        <TheTable
          :header="customTable.header"
          :body="customTable.body"
          :style="{
            maxWidth: '600px'
          }"
        >
          <template #body(points)="{ item }">
            <span
              class="others__table-point"
              :class="(Array.from(item.title)[0] === '+')
                ? 'others__table-point--incoming'
                : 'others__table-point--expense'
                "
            >
              <sm-icon
                name="Veresk"
                class="others__table-point-icon"
              />
              {{ item.title }}
            </span>
          </template>
        </TheTable>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { IProps } from '@/components/ui/TheTable/@types'
import { ref } from 'vue'
import TheTable from '@/components/ui/TheTable/TheTable.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const table = ref<IProps>({
  header: [
    {
      title: 'Дата',
      alias: 'date'
    },
    {
      title: 'Тип',
      alias: 'type'
    },
    {
      title: 'Сумма',
      alias: 'amount'
    },
  ],
  body: [
    [
      {
        title: 'Июль 2023',
        alias: 'date'
      },
      {
        title: 'Приход',
        alias: 'type'
      },
      {
        title: '20000',
        alias: 'amount'
      },
    ],
    [
      {
        title: 'Август 2023',
        alias: 'date'
      },
      {
        title: 'Приход',
        alias: 'type'
      },
      {
        title: '5000',
        alias: 'amount'
      },
    ],
    [
      {
        title: 'Сентябрь 2023',
        alias: 'date'
      },
      {
        title: 'Расход',
        alias: 'type'
      },
      {
        title: '1000',
        alias: 'amount'
      },
    ],
  ]
})

const customTable = ref<IProps>({
  header: [
    {
      title: 'Баллы'
    },
    {
      title: 'Дата'
    },
    {
      title: 'Время'
    },
  ],
  body: [
    [
      {
        title: '+ 25',
        alias: 'points'
      },
      {
        title: '21.03.2023'
      },
      {
        title: '18:36'
      },
    ],
    [
      {
        title: '- 10',
        alias: 'points'
      },
      {
        title: '20.04.2023'
      },
      {
        title: '18:36'
      },
    ],
  ]
})
</script>