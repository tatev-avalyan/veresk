<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Алерты</h2>
    <p class="uikit__prop">Расположение: <code>/src/components/ui/SmAlert</code></p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <SmAlert 
        :title="Заголовок"
        :text="Содержание"
        :type="Тип" // 'success' | 'error' | 'warning' | 'info'
        :footer-button-text="Название кнопки в футере"
        @footer-click="onFooterClick" // Обработчик клика по кнопке в футере
      >
        <template #header>
          Содержание заголовка  
        </template>

        <template #default>
          Содержание тела
        </template>

        <template #footer>
          Содержание подвала
        </template>
      </SmAlert>
    ` }}</pre>

    <div class="others__content">
      <div
        v-for="(item, i) in alerts"
        :key="`tabs-${i}`"
        class="others__column"
      >
        <SmAlert
          :title="item.title"
          :text="item.text"
          :type="item.type"
          :footer-button-text="item.footerButtonText"
          @footer-click="onFooterClick"
        >
          {{ item.text }}
        </SmAlert>
      </div>

      <div class="others__column">
        <SmAlert
          type="success"
          :show-icon="false"
        >
          <template #header>
            Алерт с кастомным содержанием
          </template>

          <template #default>
            Lorem ipsum dolor sit amet consectetur. Senectus non consectetur pellentesque porta mattis malesuada iaculis.
          </template>

          <template #footer>
            <SmButton
              type="primary"
              size="small"
            >
              <sm-icon name="Plus" />
              Кастомная кнопка
            </SmButton>
          </template>
        </SmAlert>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types'
import { IProps as IAlert } from '@/components/ui/SmAlert/types'

import { ref, inject } from 'vue'

import SmAlert from '@/components/ui/SmAlert/SmAlert.vue'
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const { createPush } = inject('notifications-plugin') as INotificationsPlugin

const alerts = ref<IAlert[]>([
  {
    title: 'Success',
    text: 'Lorem ipsum dolor sit amet consectetur. Senectus non consectetur pellentesque porta mattis malesuada iaculis.',
    type: 'success'
  },
  {
    title: 'error',
    text: 'Lorem ipsum dolor sit amet consectetur. Senectus non consectetur pellentesque porta mattis malesuada iaculis.',
    type: 'error'
  },
  {
    title: 'Warning',
    text: 'Lorem ipsum dolor sit amet consectetur. Senectus non consectetur pellentesque porta mattis malesuada iaculis.',
    type: 'warning'
  },
  {
    title: 'Info',
    text: 'Lorem ipsum dolor sit amet consectetur. Senectus non consectetur pellentesque porta mattis malesuada iaculis.',
    type: 'info',
    footerButtonText: 'Запустить пуш'
  },
])

const onFooterClick = (): void => {
  createPush({
    type: 'info',
    message: 'Это пуш из кнопки алерта!'
  })
}
</script>