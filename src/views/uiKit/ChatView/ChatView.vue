<template>
  <div class="chat-view">
    <p class="uikit__prop">Расположение: <code>/src/components/common/SmChat</code></p>
    <p class="uikit__prop">Использование:</p>
    <!-- <pre class="uikit__code">{{ `
    <AccessList :list="[
      {
        title: '_Название_',
        entrance: '_Ячейка_',
        open: true // Состояние    
      }
    ]" />
  ` }}</pre> -->

    <div class="chat-view__row">
      <div
        v-if="requestChat.messages.length"
        class="chat-view__column"
      >
        <h3 class="uikit__subtitle">Чат с заявкой</h3>
        <sm-chat
          ref="smChatElement"
          request-chat
          :request-id="requestChat.requestId"
          :header="requestChat.header"
          :messages="requestChat.messages"
          :files="requestChat.files"
          :is-readed="requestChat.isReaded"
          :is-loading="isLoading"
          @update="onUpdate()"
        >
          <!-- Подтвердить выполнение // TODO: i18n -->
          <sm-button
            type="secondary"
            size="middle"
          >
            Подтвердить выполнение
          </sm-button>
        </sm-chat>
      </div>

      <div class="chat-view__column">
        <h3 class="uikit__subtitle">Чат технической поддержки</h3>

        <sm-chat
          ref="techSupportChatElement"
          :messages="supportChat.messages"
          :files="supportChat.files"
          @update="onUpdate()"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import '@/views/uiKit/ChatView/style.scss'
import { ITechSupportChatMessage } from '@/@types/api/techSupport'
import { onBeforeUnmount, onMounted, onDeactivated, reactive, ref, inject } from 'vue'
// import { truncateText } from '@/utils/truncateText'
import { useStore } from 'vuex';
import SmChat from '@/components/common/SmChat/SmChat.vue'
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'
import avatar from '@/assets/images/operatorAvatar.svg'

const $bus: any = inject('bus')

// const {
//   stopRequestUpdater
// } = useRequests()

const store = useStore();

// const request = ref<IRequestContent | null>(null)

const requestChat = reactive({
  header: {
    operator: {
      subtitle: '',
      avatarPath: avatar
    },
    status: '',
    statusType: 'info',
    requestNumber: '',
    requestTheme: ''
  },
  messages: [],
  files: [],
  // isReaded: false
})

const supportChat = reactive({
  messages: [],
  files: []
})

// const requestId = 3770 // For example

const smChatElement = ref<InstanceType<typeof SmChat>>()
const techSupportChatElement = ref<InstanceType<typeof SmChat>>()
const isLoading = ref<boolean>(false)

// Methods

// const fetchRequestData = () => {
//   fetchRequestDetails(requestId)
//     .then((result) => {
//       // request.value = result
//       if (requestChat.header) {
//         requestChat.header.status = result.Status
//         requestChat.header.requestNumber = result.RequestNumber
//         requestChat.header.requestTheme = truncateText(result.Name, 27)
//       }

//       requestChat.requestId = result.ID
//       requestChat.isReaded = result.IsReadedByClient

//       requestChat.messages = result.Messages
//         ?.map((message) => ({
//           date: message.Added,
//           isUser: message.IsSelf,
//           fileId: message.FileID,
//           text: message.Text,
//           isHidden: message.IsHidden
//         }))

//       requestChat.files = result.Files
//         ?.map((file) => ({
//           id: file.ID,
//           name: file.Name,
//           size: file.FileSize
//         }))

//       startRequestUpdater(requestId)

//       smChatElement.value?.scrollMessagesToBottom()
//     })
// }

const fetchTechSupportMessages = async (updating = false as boolean) => {  
  isLoading.value = updating;
  await store.dispatch('techSupport/fetchMessages')
    .then(async (result: any) => {
      const newMessages = ref([])
      const newFiles = ref([])

      Promise.all(result.Messages
        ?.map(async (message: ITechSupportChatMessage) => {
          if (message.FileID >= 0) {
            const fileData = await store.dispatch('techSupport/fetchFile', message.FileID)
              .then((file) => {
                const name = message
                  .Text
                  .split(': ')
                  .pop() as string

                return {
                  id: message.FileID,
                  name: name,
                  size: file.size
                }
              })

            newFiles.value.push(fileData)
          }

          newMessages.value.push({
            date: message.Added,
            isUser: message.IsSelf,
            fileId: message.FileID,
            text: message.Text,
          })
        })).then(() => {
          techSupportChatElement.value?.scrollMessagesToBottom()
        })

      if (updating) {
        supportChat.messages = [
          ...supportChat.messages,
          ...newMessages.value
        ]
        if (supportChat.files) {
          supportChat.files = [
            ...supportChat.files,
            ...newFiles.value
          ]
        }
      } else {
        // $techSupport.messagesUpdater()
        supportChat.messages = newMessages.value
        supportChat.files = newFiles.value
      }

      techSupportChatElement.value?.scrollMessagesToBottom()
      isLoading.value = false;
    })
}

const onUpdate = () => {
  // NOTE: Только, когда авторизован
  // fetchRequestData()
  fetchTechSupportMessages(true)
}

// Hooks
/**
 * NOTE: Мы не можем расположить вызов функции до ее объявления, 
 * если она объявлена в const. Мне переписывать объявления функций на "function",
 * чтобы можно было располагать хуки ЖЦ, как в гайдлайне, перед методами?
 */

// NOTE: Только, когда авторизован
// fetchRequestData()
fetchTechSupportMessages()

onMounted(() => {
  $bus.on('requestIsUpdated', () => {
    smChatElement.value?.scrollMessagesToBottom()
  })
})

onBeforeUnmount(() => {
  // stopRequestUpdater()
  // $techSupport.stopMessagesUpdater()
})

onDeactivated(() => {
  $bus.off('requestIsUpdated')
})
</script>