<template>
  <div
    ref="rootElement"
    class="chat-messages"
  >
    <sm-alert
      v-if="!messageGroups.length"
      type="info"
      class="chat-messages__alert"
    >
      Сообщений нет
      <!-- TODO: i18n -->
    </sm-alert>

    <template v-else>
      <div
        v-for="(group, index) in messageGroups"
        :key="`message-group-${index}`"
        class="chat-messages__message-group"
      >
        <template v-if="group.messages.length">
          <div class="chat-message__stiky-data">
            <time
              class="chat-message__date"
              :title="group.date"
            >
              {{ displayGroupDate(group.date) }}
            </time>
          </div>

          <template
            v-for="(message, subIndex) in group.messages"
            :key="`message-${subIndex}`"
          >
            <div
              v-if="!message.isHidden"
              class="chat-messages__message"
              :class="getMessageClassList(message)"
            >
              <article class="message">
                <div
                  v-if="message.hasFile"
                  class="message__file"
                  @click="handleDownloadFile(message.fileId)"
                >
                  <div class="file">
                    <div class="file__icon">
                      <sm-icon name="FileText" />
                    </div>
                    <div class="file__info">
                      <p class="file__name">{{ message.file?.fileName }}</p>
                      <p class="file__size">{{ message.file?.fileSize }}</p>
                    </div>
                  </div>

                  <message-info
                    :date="message.date"
                    :icon="checkIcon"
                    :is-readed="props.isReaded"
                  />
                </div>

                <div
                  v-else
                  class="message__text"
                >
                  {{ message.text }}
                  <message-info
                    :date="message.date"
                    :icon="checkIcon"
                    :is-readed="props.isReaded"
                  />
                </div>

                <svg
                  width="13"
                  height="4"
                  fill="none"
                  class="message__appendix"
                >
                  <path
                    d="M0.0983515 3.0441L0.457452 2.8336C2.00205 1.9109 3.18875 0.9661 4.03205 0H12.4229C9.23175 2.7391 5.15135 3.8743 0.180852 3.4046C0.117352 3.3986 0.0606518 3.3636 0.0281515 3.3102C-0.0280485 3.2179 0.00335121 3.0988 0.0983515 3.0441Z"
                    fill="currentColor"
                  />
                </svg>
              </article>
            </div>
          </template>
        </template>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { IMessagesGroup, IMessage, IFileInfo } from '@/@types/chat';
import { computed, inject } from 'vue';
import { convertBytesToSpecifiedFormat } from '@/utils/convertBytes';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmAlert from '@/components/ui/SmAlert/SmAlert.vue';
import MessageInfo from '@/components/common/SmChat/SmChatMessageInfo.vue';

// [START] Types and interfaces
type MessageIsReaded = boolean;

interface IEnhancedFile {
  fileSize: string;
  fileName: string;
}

interface IEnhancedMessage extends IMessage {
  hasFile: boolean;
  file?: IEnhancedFile;
}

interface IEnhancedMessageGroup extends IMessagesGroup {
  messages: IEnhancedMessage[];
}
// [END] Types and interfaces
const dayjs: any = inject('dayjs')

// [START] Props
const props = withDefaults(
  defineProps<{
    list: IMessagesGroup[];
    files?: IFileInfo[] | [];
    isReaded?: MessageIsReaded;
  }>(),
  {
    files: () => [],
    isReaded: false,
  },
);
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'downloadFile', fileId: number): void;
}>();
// [END] Emits

// [START] Computed
// {START} Вспомогательные методы для messageGroups
const enhanceMessages = (
  messages: IMessage[] = [],
  files?: IFileInfo[],
): IEnhancedMessage[] => {
  return messages.map((message) => {
    const hasFile = message.fileId > 0;

    if (hasFile) {
      const file = files?.find((file) => file.id === message.fileId);

      return {
        ...message,
        hasFile,
        file: {
          fileSize: file ? convertBytesToSpecifiedFormat(file.size) : '0',
          fileName: file?.name || '',
        },
      };
    }

    return { ...message, hasFile };
  }).sort((messageA, messageB) => {
    const dateA: number = dayjs(messageA.date, 'DD.MM.YYYY HH:mm:ss').valueOf();
    const dateB: number = dayjs(messageB.date, 'DD.MM.YYYY HH:mm:ss').valueOf();
    return dateA - dateB;
  });
};

const enhanceMessageGroup = (
  group: IMessagesGroup,
  files?: IFileInfo[],
): IEnhancedMessageGroup => {
  return {
    ...group,
    messages: enhanceMessages(group.messages, files),
  };
};
// {END} Вспомогательные методы для messageGroups

const messageGroups = computed(() => {
  return props.list.map((group) => enhanceMessageGroup(group, props.files));
});

const checkIcon = computed(() => (props.isReaded ? 'DoubleCheck' : 'Check'));
// [END] Computed

// [START] Methods
const handleDownloadFile = (fileId: number): void => {
  emits('downloadFile', fileId);
};

const isToday = (date: string): boolean =>
  dayjs(date, 'D MMMM YYYY').diff(dayjs(), 'day') === 0;

const formatGroupDate = (date: string): string =>
  dayjs(date, 'D MMMM YYYY').format('D MMMM');

const displayGroupDate = (date: string): string =>
  isToday(date) ? 'Сегодня' : formatGroupDate(date);

const getMessageClassList = (message: IMessage): string[] => {
  const classList = [];

  if (message.fileId > 0) {
    classList.push('chat-messages__message--has-file');
  }

  if (message.isUser) {
    classList.push('chat-messages__message--user');
  } else {
    classList.push('chat-messages__message--operator');
  }

  return classList;
};
// [END] Methods
</script>
