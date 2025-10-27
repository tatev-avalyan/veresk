<template>
  <sm-loader v-if="isLoader"></sm-loader>

  <sm-chat-help-tree
    v-if="!requestChat"
    @update-help-tree="updateHelpTree"
    @send-message="handleSendMessage"
  />

  <div class="chat-form">
    <div class="chat-form__file-previews">
      <sm-chat-attaching-files
        v-model="files"
        :max-size-mb="maxSizeMb"
        ref="fileInputElement"
        multiply
      />
    </div>

    <form class="chat-form__form">
      <sm-icon-button
        icon-name="Clip"
        class="chat-form__attach-button"
        @click="handleAttachFile"
      />

      <sm-textarea
        ref="teaxareaElement"
        v-model="messageText"
        :auto-height="true"
        class="chat-form__textarea"
        @keyup="handleKeyup"
      />

      <sm-icon-button
        icon-name="Plane"
        :disabled="isSendButtonDisabled"
        class="chat-form__send-button"
        @click="handleSendMessage"
      />
    </form>
  </div>

  <phone-form-modal
    v-model="showPhoneFormModal"
    @send="handlePrepareSendMessage"
  />
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';

import { useStore } from 'vuex';

import { useRequests } from '@/composables/requests';
import { useTechSupport } from '@/composables/techSupport';

import SmChatAttachingFiles from '@/components/common/SmChat/SmChatAttachingFiles.vue';
import SmTextarea from '@/components/ui/form/SmTextarea/SmTextarea.vue';
import SmIconButton from '@/components/ui/buttons/SmIconButton/SmIconButton.vue';
import PhoneFormModal from '@/components/common/SmChat/SmChatPhoneFormModal.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmChatHelpTree from '@/components/common/SmChat/SmChatHelpTree.vue';

import { IChatFormProps } from '@/@types/components/chat';
import type { IFileData } from '@/@types/common'
import { IMessage } from '@/@types/components/chat';

// [START] Types and interfaces
type IsShowPhoneFormModal = boolean;
// [END] Types and interfaces

// [START] Composables
const store = useStore();
const requests = useRequests();
const techSupport = useTechSupport();
// [END] Composables

// [START] Props
const props = withDefaults(
  defineProps<IChatFormProps>(),
  {
    requestChat: false,
    isUpdating: false,
  },
);
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update'): void;
  (e: 'sendMessage'): void;
  (e: 'updateHelpTree', value: IMessage[]): void;
}>();
// [END] Emits

// [START] Variables
const fileInputElement = ref<InstanceType<typeof SmChatAttachingFiles>>();
const textareaElement = ref<InstanceType<typeof SmTextarea>>();
const messageText = ref<string>('');
const files = ref<IFileData[]>([]);
const showPhoneFormModal = ref<IsShowPhoneFormModal>(false);
const isLoading = ref<boolean>(false);
// [END] Variables

// [START] Computed
const isSendButtonDisabled = computed(
  () => !(messageText.value.length || files.value.length),
);

const userPhone = computed((): string => {
  const localPhone = techSupport.getPhone();

  return store.getters['user/getUser'].phone || localPhone || '';
});

const isLoader = computed((): boolean => isLoading.value || props.isUpdating);

// [END] Computed

// [START] Methods

// {START} Send message methods
const sendRequest = async () => {
  emits('sendMessage')

  if (messageText.value.trim() != '') {
    await sendRequestMessage();
  }

  if (files.value.length) {
    await sendRequestFiles();
  }
};

// Вспомогательные функции
const sendRequestMessage = () => {
  isLoading.value = true

  requests.sendMessage({
    requestId: props.requestId || null,
    text: messageText.value.trim(),
  }).then((result) => {
    if (result.isSucceed) {
      messageText.value = '';

      textareaElement.value?.setAreaHeight()

      setTimeout(() => {
        emits('update');
        isLoading.value = false
      }, 1000)
    }
  });
};

const sendRequestFiles = () => {
  isLoading.value = true

  Promise.all(
    files.value.map(({ file }: IFileData) => {
      const formData: FormData = new FormData();

      if (props.requestId) {
        formData.append('requestId', props.requestId.toString());
      }
      formData.append('file', file);

      requests.sendFile(formData);
    }),
  )
    .then(() => {
      setTimeout(() => {
        emits('update');

        isLoading.value = false

        fileInputElement.value?.clearFiles();
      }, 1000 * files.value.length)
    });
};
// {END} Send message methods

// {START} Tech support methods
const sendTechSupportMessage = async () => {
  if (!userPhone.value) {
    showPhoneFormModal.value = true;
    return;
  }

  if (messageText.value.length) {
    await sendTechSupportTextMessage(userPhone.value);
  }

  if (files.value.length) {
    await sendTechSupportFiles();
  }
};

// Вспомогательные функции
const sendTechSupportTextMessage = async (phone: string) => {
  await techSupport.sendMessage({
    phone,
    deviceId: techSupport.getDeviceId(),
    text: messageText.value,
  });
  messageText.value = '';
  emits('update');
};

const sendTechSupportFiles = async () => {
  await Promise.all(
    files.value.map(async ({ file }: IFileData) => {
      const formData: FormData = new FormData();
      formData.append('deviceId', techSupport.getDeviceId() || '');
      formData.append('file', file);
      await techSupport.sendFile(formData);
    }),
  );
  fileInputElement.value?.clearFiles();
  emits('update');
};
// {END} Tech support methods

// Handlers methods
const handleAttachFile = () => {
  fileInputElement.value?.attachFiles();
};

const handleSendMessage = async (message?: string) => {
  if (message) {
    messageText.value = message;
  }
  if (props.requestChat) {
    await sendRequest();
  } else {
    await sendTechSupportMessage();
  }
};

const handlePrepareSendMessage = (phone: string) => {
  techSupport.setPhone(phone);
  showPhoneFormModal.value = false;
  handleSendMessage();
};

const handleKeyup = (event: KeyboardEvent) => {
  if (event.code === 'Enter') {
    if (!event.shiftKey) {
      messageText.value = messageText.value.replace(/\n$/m, '');
      event.preventDefault()
      handleSendMessage()
    }
  }
};

const updateHelpTree = (list: IMessage[]) => {
  emits('updateHelpTree', list);
};
// [END] Methods
</script>
