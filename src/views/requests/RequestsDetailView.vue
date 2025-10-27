<template>
  <section class="requests-detail-view">
    <sm-breadcrumbs
      :items="breadcrumbs"
      class="requests-detail-view__breadcrumbs"
    />

    <sm-loader v-if="isLoading"></sm-loader>

    <sm-chat
      v-else
      ref="smChatElement"
      request-chat
      :requestId="requestId"
      :header="chatHeaderProps"
      :messages="messages"
      :files="files"
      :allow-writing="allowWriting"
      class="requests-detail-view__chat"
      @update="requestUpdater(requestId)"
      @send-message="handleSendMessage()"
    >
      <template v-if="!isClosed">
        <!-- TODO: Метод на клик -->
        <!-- Оплатить заявку -->
        <sm-button
          v-if="showPayButton"
          type="primary"
          size="middle"
        >
          {{ t('buttons.pay') }}
        </sm-button>

        <!-- Переоткрыть заявку -->
        <sm-button
          v-if="showReopenButton"
          type="secondary"
          size="middle"
          @click="handleOpenReopenRequestModal()"
        >
          {{ t('buttons.reopen') }}
        </sm-button>

        <!-- Закрыть выполненную заявку -->
        <sm-button
          v-if="showCloseCompletedRequestButton"
          type="primary"
          size="middle"
          @click="handleCloseRequestModal()"
        >
          {{ t('buttons.confirm') }}
        </sm-button>
      </template>
    </sm-chat>
  </section>

  <sm-close-modal
    v-model="showCloseModal"
    @close-request="handleCloseRequest($event)"
  />

  <sm-reopen-request-modal
    v-model="showReopenRequestModal"
    :access-code="accessCode"
    :request-number="request?.RequestNumber"
    @reopen-request="handleReopenRequest($event)"
  />
</template>

<i18n src="@/views/requests/messages.json"></i18n>

<script lang="ts" setup>
import { inject, reactive, ref, computed, onMounted, nextTick, onUnmounted } from 'vue';

import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { useRequests } from "@/composables/requests";
import { useConfig } from '@/composables/config';

// import { truncateText } from '@/utils/truncateText'

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmChat from '@/components/common/SmChat/SmChat.vue';
import SmBreadcrumbs from "@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue";
import SmCloseModal from '@/components/requests/SmCloseModal/SmCloseModal.vue';
import SmReopenRequestModal from '@/components/requests/SmReopenRequestModal/SmReopenRequestModal.vue'
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';

import { IRequestContent, IRequestsUpdate } from "@/@types/api/requests";
import { ICloseRequestModalForm } from "@/@types/components/requests";
import { IHeaderProps, IMessage, IFileInfo } from "@/@types/components/chat";
import { IBreadcrumbsItem } from '@/@types/components/ui/breadcrumbs';

import { IAppSetting } from '@/@types/config';
import '@/views/requests/style.scss';

// Global
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { fetchRequestUpdates, fetchRequestDetails, setReadedFlag, getStatusType, sendMessage, closeRequest } = useRequests()
const { getAppSettings } = useConfig();

const $dayjs: any = inject('dayjs')
const { createPush }: any = inject('notifications-plugin');

// Data

const appSettings: IAppSetting = getAppSettings();
const isLoading = ref<boolean>(true)
const requestId = +route.params.id;
const request = ref<IRequestContent | null>(null)
const chatHeaderProps = reactive<IHeaderProps>({
  date: '',
  operator: {
    name: '',
    subtitle: 'Онлайн 24 часа'
  },
  requestNumber: '',
  status: '',
  statusType: 'success',
  detailInfo: [],
})
const messages = ref<IMessage[]>([])
const files = ref<IFileInfo[]>([])
const smChatElement = ref<InstanceType<typeof SmChat> | null>(null);
const isClosed = ref<boolean>(false)
const showCloseModal = ref<boolean>(false)
const showReopenRequestModal = ref<boolean>(false)
const accessCode = ref<string>('')
const requestUpdaterId = ref<number>(0);
const updaterDelay = 20000;

const breadcrumbs = ref<IBreadcrumbsItem[]>([
  {
    text: t('breadcrumbs.requests'),
    route: { name: 'Requests', query: { tab: 0 } },
  },
])

// Computed
const canPay = computed(() => (
  request.value &&
  // 5 – Выполнена(выполнена)
  request.value.StatusID != 5 &&
  // 6 - Житель подтвердил(закрыл) (закрыта)
  request.value.StatusID != 6 &&
  // 7 - Отменена(житель отказался) (закрыта)
  request.value.StatusID != 7 &&
  // 8 - Закрыта с низкой оценкой(закрыта)
  request.value.StatusID != 8 &&
  // 10 - Закрыта, низкая оценка обработана(закрыта)
  request.value.StatusID != 10 &&
  // 11 - Закрыта сотрудником(закрыта)
  request.value.StatusID != 11 &&
  // 12 - Закрыта автоматически(закрыта)
  request.value.StatusID != 12
));

const canClose = computed((): boolean => (
  !request.value?.IsClosed
));

const showPayButton = computed((): boolean => {
  const requestValue = request.value;
  const messagesCount = messages.value.length;
  const lastMessage = messagesCount > 0 ? requestValue?.Messages[messagesCount - 1] : null;

  const { IsPaid, CanPayOnMobileApp, IsPaidByUser } = requestValue || {};

  const isRequestEligibleForPayment = requestValue && IsPaid && CanPayOnMobileApp;

  const { IsSelf } = lastMessage || {};

  const isLastMessageValid = lastMessage && !IsSelf;

  const isNotPaidByUser = requestValue && !IsPaidByUser;

  const canShowPayButton = !!(isRequestEligibleForPayment && isLastMessageValid && isNotPaidByUser && canPay.value);

  return canShowPayButton;
});

const showReopenButton = computed((): boolean => (
  request.value?.StatusID === 5
));

const showCloseCompletedRequestButton = computed((): boolean => {
  const hasClosePermission = canClose.value;
  const isRequestCompleted = request.value?.StatusID === 5;

  return hasClosePermission && isRequestCompleted;
});

const allowWriting = computed((): boolean => {
  const isCommentingEnabled = !appSettings.disableCommentingRequests;
  const isRequestOpen = !request.value?.IsClosed;
  const isRequestNotCompleted = request.value?.StatusID !== 5;

  return isCommentingEnabled && isRequestOpen && isRequestNotCompleted;
});

// Methods
const requestUpdater = (requestId: number) => {
  clearTimeout(requestUpdaterId.value);

  fetchRequestUpdates({
    currentRequestId: requestId,
  }).then((result: IRequestsUpdate) => {
    if (result.CurrentRequestUpdates) {
      fetchRequestData();
    }

    requestUpdaterId.value = setTimeout(() => {
      requestUpdater(requestId)
    }, updaterDelay);
  });
};

const stopRequestUpdater = () => {
  clearTimeout(requestUpdaterId.value);
};

const fetchRequestData = () => {
  fetchRequestDetails(requestId)
    .then((result) => {
      if (!result) {
        router.push({ name: 'NotFound' })
        return
      }

      request.value = result
      document.title = document.title.replace(/_requestNumber_/, result.RequestNumber)

      if (!result.IsReadedByClient) {
        setReadedFlag(requestId)
      }

      if (result.AcceptedDispatcher) {
        chatHeaderProps.operator = {
          name: result.AcceptedDispatcher
        }
      }

      chatHeaderProps.status = result.Status
      chatHeaderProps.statusType = getStatusType(result.StatusID || 0)
      chatHeaderProps.requestNumber = result.RequestNumber
      // chatHeaderProps.requestTheme = truncateText(result.TypeName, 27)
      chatHeaderProps.date = $dayjs(result.Added, 'DD.MM.YYYY HH:mm:ss').format('D MMMM')

      chatHeaderProps.detailInfo = [
        { name: 'Номер заявки', value: result.RequestNumber },
        { name: 'Адрес', value: result.Address },
        { name: 'Услуга', value: result.TypeName },
        { name: 'Принявший диспетчер', value: result.AcceptedDispatcher },
      ]

      // addMessages(result.Messages);
      messages.value = [
        ...result.Messages
          .map((message): IMessage => ({
            date: message.Added,
            isUser: message.IsSelf,
            fileId: message.FileID,
            text: message.Text,
            isHidden: message.IsHidden
          }))
      ]

      files.value = result.Files
        ?.map((file) => ({
          id: file.ID,
          name: file.Name,
          size: file.FileSize
        }))

      isClosed.value = result.IsClosed

      breadcrumbs.value.push({
        text: t('breadcrumbs.request_name', [
          $dayjs(result.Added, 'DD.MM.YYYY HH:mm:SS').format('D MMMM')
        ])
      })

      isLoading.value = false

      smChatElement.value?.scrollMessagesToBottom()
    })
}

const handleCloseRequestModal = () => {
  stopRequestUpdater()
  showCloseModal.value = true
}

const handleOpenReopenRequestModal = () => {
  stopRequestUpdater()
  showReopenRequestModal.value = true
}

const handleCloseRequest = (data: ICloseRequestModalForm) => {
  closeRequest({
    ...data,
    requestId
  })
    .then((result) => {
      requestUpdater(requestId);

      if (result.isSucceed) {
        showCloseModal.value = false

        createPush({
          type: 'success',
          message: 'Заявка закрыта',
          duration: 5000,
        });
      }

      if (result.error) {
        createPush({
          type: 'error',
          message: result.error,
          duration: 5000,
        });
      }

      setTimeout(() => {
        requestUpdater(requestId);
      }, updaterDelay)
    })
}

const handleSendMessage = () => {
  stopRequestUpdater()
}

const handleReopenRequest = (message: string) => {
  sendMessage({
    requestId,
    text: message.trim(),
  })
    .then((result) => {
      if (result.isSucceed) {
        setTimeout(() => {
          requestUpdater(requestId);

          showReopenRequestModal.value = false

          createPush({
            type: 'success',
            message: 'Заявка переоткрыта',
            duration: 5000,
          });
        }, 1000)
      }

      if (result.error) {
        createPush({
          type: 'error',
          message: result.error,
          duration: 5000,
        });
      }
    })
}

const scrollPageToTop = () => {
  nextTick(() => {
    window.scrollTo({
      top: 0,
    });
  })
}

const initPage = async () => {
  accessCode.value = route.params.code?.toString() || '';

  fetchRequestData();

  setTimeout(() => {
    requestUpdater(requestId);
  }, updaterDelay);
}

// Hooks

onMounted(() => {
  scrollPageToTop()
})

onUnmounted(() => {
  stopRequestUpdater();
})

// Created
initPage();
</script>
