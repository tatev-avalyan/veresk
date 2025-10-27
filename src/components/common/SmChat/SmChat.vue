<template>
  <section class="chat">
    <div class="chat__header">
      <sm-chat-header
        v-bind="props.header"
        :request-chat="props.requestChat"
      />
    </div>

    <div
      ref="chatMessagesElement"
      class="chat__messages"
    >
      <sm-chat-messages
        ref="chatMessagesComponentElement"
        :list="messagesGroups"
        :files="props.files"
        :is-readed="props.isReaded"
        @download-file="handleDownloadFile"
      />
    </div>

    <div class="chat__form">
      <div class="chat__buttons">
        <slot name="default"></slot>
      </div>

      <sm-chat-form
        v-if="props.allowWriting"
        :request-chat="props.requestChat"
        :request-id="props.requestId"
        :is-updating="isLoading"
        :max-size-mb="10"
        @update="handleUpdate"
        @update-help-tree="updateHelpTree"
        @send-message="handleSendMessage"
      />
    </div>
  </section>
</template>

<script
  lang="ts"
  setup
>
import {
  IChat,
  IMessage,
} from '@/@types/components/chat';

import {
  withDefaults,
  defineProps,
  computed,
  defineEmits,
  defineExpose,
  nextTick,
  ref,
  inject,
  onMounted,
} from 'vue';
import { useRequests } from '@/composables/requests';
import { useTechSupport } from '@/composables/techSupport';
import { map as _map, groupBy as _groupBy } from 'lodash';

import SmChatHeader from '@/components/common/SmChat/SmChatHeader.vue';
import SmChatMessages from '@/components/common/SmChat/SmChatMessages.vue';
import SmChatForm from '@/components/common/SmChat/SmChatForm.vue';

// [START] Composables
const requestsComposables = useRequests();
const techSupportComposables = useTechSupport();
// [END] Composables
const dayjs: any = inject('dayjs');

// [START] Props
const props = withDefaults(
  defineProps<IChat>(),
  {
    requestChat: false,
    files: () => [],
    isReaded: false,
    isLoading: false,
    allowWriting: true,
  },
);
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update'): void;
  (e: 'sendMessage'): void;
}>();
// [END] Props

// [START] Variables
const chatMessagesElement = ref<HTMLElement | null>(null);
const chatMessagesComponentElement = ref<any>(null);
const chatMessagesScrollHeight = ref(0);
const downloadFile = props.requestChat
  ? requestsComposables.downloadFile
  : techSupportComposables.downloadFile;
const helpTreeMessages = ref<IMessage[]>([]);
// [END] Variables

// [START] Computed
const messagesGroups = computed(() => {
  // В компоненте SmChatMessages на вход принимается массив, а не объект
  const fullList = [...props.messages, ...helpTreeMessages.value]
    .sort((messageA, messageB) => {
      const timestampA = Number(new Date(messageA.date));
      const timestampB = Number(new Date(messageB.date));
      return timestampA - timestampB;
    });
  return _map(
    _groupBy(fullList, (message: IMessage) =>
      dayjs(message.date, 'DD.MM.YYYY HH:mm:ss').format('D MMMM YYYY'),
    ),
    (item: IMessage, key: string) => ({
      date: key,
      messages: item,
    }),
  )
});
// [END] Computed

// [START] Methods
const handleUpdate = () => {
  scrollMessagesToBottom();
  emits('update');
};

const handleDownloadFile = (fileId: number) => {
  downloadFile({
    id: fileId,
    name: props.files?.find((file) => file.id === fileId)?.name || 'file',
  });
};

const scrollMessagesToBottom = () => {
  nextTick(() => {
    const scrollHeight: number =
      chatMessagesComponentElement.value?.$el.scrollHeight || 0;

    if (chatMessagesScrollHeight.value < scrollHeight) {
      chatMessagesScrollHeight.value = scrollHeight;
      chatMessagesElement.value?.scrollTo({
        top: chatMessagesScrollHeight.value,
        behavior: 'smooth',
      });
    }
  });
};

const handleSendMessage = () => {
  emits('sendMessage')
};

const updateHelpTree = (list: IMessage[]) => {
  helpTreeMessages.value = list;
  scrollMessagesToBottom();
};
// [END] Methods

// Hooks

onMounted(() => {
  nextTick(() => {
    scrollMessagesToBottom()
  })
})

// Вызов методов из родительского компонента
defineExpose({
  scrollMessagesToBottom,
});
</script>
