<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Снекбары</h2>
    <p class="uikit__prop">Расположение: <code>src/plugins/notificationsPlugin</code></p>
    <!-- <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      // Получить функцию создания уведомления:
      import { inject } from 'vue'
      const { createPush } = inject('notifications-plugin') as INotificationsPlugin

      // Вызвать функцию:
      createPush({
        type: 'success',
        message: 'Сообщение',
        showClose: true, // показывать кнопку закрытия
        duration: 6000, // Задержка, после которой пуш исчнет. В миллесекундах. Если 0, то пуш не будет исчезать автоматически
        slots: { // Слоты:
          default: component, // В качестве занчения компонент сгенерированный vue-методом defineComponent
          footer: component
        }
      })
    ` }}</pre> -->

    <div class="others__content">
      <div
        v-for="(item, i) in buttons"
        :key="`tabs-${i}`"
        class="others__column"
      >
        <h3 class="uikit__subtitle">{{ item.name }}</h3>
        <SmButton
          :type="item.type"
          size="small"
          @click="item.handler"
        >
          Показать снекбар
        </SmButton>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { INotificationButton } from '../@types'
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types'

import { ref, inject } from 'vue'

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
// import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue'

const { createSnackbar, createPush } = inject('notifications-plugin') as INotificationsPlugin

const buttons = ref<INotificationButton[]>([
  {
    name: 'Простой горизонтальный snackbar',
    type: 'primary',
    handler: () => {
      createSnackbar({
        message: 'Это простой горизонтальный snackbar',
        duration: 6000,
      })
    }
  },
  {
    name: 'Горизонтальный snackbar с кнопкой закртытия',
    type: 'primary',
    handler: () => {
      createSnackbar({
        message: 'Я простой горизонтальный snackbar. Не закрываюсь автоматически. Закрой меня.',
        duration: 0,
        showClose: true
      })
    }
  },
  {
    name: 'Простой горизонтальный snackbar с кнопкой действия',
    type: 'primary',
    handler: () => {
      createSnackbar({
        message: 'Нажми на кнопку действия.',
        duration: 5000,
        showClose: false,
        action: {
          title: 'Сделать что-нибудь',
          handler: () => {
            createPush({
              type: 'success',
              message: 'Вы великолепны!'
            })
          }
        }
      })
    }
  },
  {
    name: 'Горизонтальный snackbar с кнопками действия и закрытия',
    type: 'primary',
    handler: () => {
      createSnackbar({
        message: 'Нажми на кнопку действия.',
        duration: 0,
        showClose: true,
        action: {
          title: 'Сделать что-нибудь',
          handler: () => {
            createPush({
              type: 'success',
              message: 'Вы великолепны!'
            })
          }
        }
      })
    }
  },
  {
    name: 'Вертикальный snackbar',
    type: 'primary',
    handler: () => {
      createSnackbar({
        message: 'Это простой вертикальный snackbar',
        duration: 0,
        vertical: true,
        showClose: true,
      })
    }
  },
  {
    name: 'Вертикальный snackbar с кнопками действия и закрытия',
    type: 'primary',
    handler: () => {
      createSnackbar({
        message: 'Нажми на кнопку действия.',
        duration: 0,
        vertical: true,
        showClose: true,
        action: {
          title: 'Действие',
          handler: () => {
            createPush({
              type: 'success',
              message: 'Вы великолепны!'
            })
          }
        }
      })
    }
  },
])
</script>