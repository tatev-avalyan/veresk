<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Пуши</h2>
    <p class="uikit__prop">Расположение: <code>src/plugins/notificationsPlugin</code></p>
    <p class="uikit__prop">Использование:</p>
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
    ` }}</pre>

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
          Показать пуш
        </SmButton>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref, inject, defineComponent, h } from 'vue'

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue'

const { createPush }: any = inject('notifications-plugin')

const buttons = ref([
  {
    name: 'Простой success-пуш',
    type: 'success',
    handler: () => {
      createPush({
        type: 'success',
        message: 'Сообщение об успехе',
        duration: 0,
      })
    }
  },
  {
    name: 'Простой error',
    type: 'error',
    handler: () => {
      createPush({
        type: 'error',
        message: 'Сообщение об ошибке',
        duration: 0,
      })
    }
  },
  {
    name: 'Простой warning',
    type: 'warning',
    handler: () => {
      createPush({
        type: 'warning',
        message: 'Предупреждение',
        duration: 0,
      })
    }
  },
  {
    name: 'Простой info',
    type: 'info',
    handler: () => {
      createPush({
        type: 'info',
        message: 'Сообщение с информацией',
        duration: 0,
      })
    }
  },
  {
    name: 'Кастомный info',
    type: 'secondary',
    handler: () => {
      createPush({
        type: 'info',
        message: 'Сообщение с информацией с кастомным футером',
        duration: 0,
        slots: {
          footer: defineComponent({
            render() {
              return [
                h('div',
                  { class: 'others__notification-buttons' },
                  [
                    h(SmTextButton, {
                      type: 'primary',
                      onClick: () => {
                        createPush({
                          type: 'warning',
                          message: `Да здравствует рекурсия! Это сообщение - 
                            результат клика по кнопке в пуше`
                        })
                      }
                    }, 'Кнопка 1'),
                    h(SmTextButton, { type: 'primary' }, 'Кнопка 2')
                  ])
              ]
            },
          })
        }
      })
    },
  },
  {
    name: 'Автоматическое закрытие',
    type: 'success',
    handler: () => {
      createPush({
        type: 'info',
        message: 'Сообщение с информацией',
        showClose: false
      })
    }
  },
])
</script>