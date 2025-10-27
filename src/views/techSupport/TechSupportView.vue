<template>
  <section class="tech-support-view view__content">
    <sm-chat
      ref="chatInstance"
      :messages="supportChat.messages"
      :files="supportChat.files"
      :is-loading="isLoading"
      @update="getMessages()"
    />
  </section>
</template>

<script lang="ts" setup>
// Modules
import { ref, reactive, onUnmounted } from 'vue';

// Composables
import { useStore } from 'vuex';

// Components
import SmChat from '@/components/common/SmChat/SmChat.vue'
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';

// Types
import { ITechSupportChatInfo } from '@/@types/api/techSupport';
import { IMessage, IFileInfo } from '@/@types/components/chat';

// Styles
import '@/views/techSupport/style.scss';

// Composables
const store = useStore();

// Data
const chatInstance = ref<InstanceType<typeof SmChat> | null>(null);

const isLoading = ref<boolean>(false);
const supportChat = reactive<{
  messages: IMessage[];
  files: IFileInfo[];
}>({
  messages: [],
  files: []
})

let messageUpdaterId = ref<number>(0);
const updaterDelay = 20000;

// Methods
const messagesUpdater = () => {
  clearTimeout(messageUpdaterId.value);

  messageUpdaterId.value = setTimeout(() => {
        getMessages(false);
        messagesUpdater();
  }, updaterDelay);
};

const stopMessagesUpdater = () => {
  clearTimeout(messageUpdaterId.value);
};

const getMessages = async (isLoader = true) => {
  isLoading.value = isLoader;
  try {
    const result: ITechSupportChatInfo = await store.dispatch('techSupport/fetchMessages');

    const newMessages: IMessage[] = result.Messages.filter((message) => {
      return !(message.ID > 0 && message.Text === 'Чат со службой поддержки');
    }).map((message) => ({
      date: message.Added,
      isUser: message.IsSelf,
      fileId: message.FileID,
      text: message.Text,
    }));

    const filePromises = result.Messages.filter((message) => message.FileID > 0)
      .map(async (message) => {
        const file = await store.dispatch('techSupport/fetchFile', message.FileID);
        const fileName = message.Text.split(': ').pop() as string;

        return {
          id: message.FileID,
          name: fileName,
          size: file.size,
        };
      });

    const newFiles: IFileInfo[] = await Promise.all(filePromises);

    supportChat.messages = newMessages;
    supportChat.files = newFiles;

    chatInstance.value?.scrollMessagesToBottom();
  } catch (error) {
    console.error('Ошибка при получении сообщений или файлов:', error);
    throw new Error(`Ошибка при получении сообщений или файлов: ${error}`);
  } finally {
    isLoading.value = false;
  }
};

const initPage = async () => {
  getMessages();

  setTimeout(() => {
    messagesUpdater();
  }, updaterDelay);
}

// Hooks

onUnmounted(() => {
  stopMessagesUpdater();
})

// Created
initPage();
</script>