<template>
  <section class="requests-view view__content">
    <sm-loader v-if="isLoading" />

    <div class="view__header requests-view__header">
      <h1 class="view__title">{{ t('view_title') }}</h1>
    </div>

    <div class="requests-view__filter">
      <segmented-button-set
        :items="filterButtons"
        :button-props="{ disabled: !requestsList.length }"
        class="requests-view__filter-buttons"
        @click="handleFilter($event)"
      >
        <template v-slot="{ item }">
          {{ item.content }}
        </template>
      </segmented-button-set>

      <sm-tabs
        v-model="activeTab"
        :list="tabList"
        class="requests-view__filter-tabs"
      ></sm-tabs>
    </div>

    <sm-no-data
      v-if="!accounts.length"
      :title="t('no_personal_accounts')"
      :text="t('no_personal_accounts_detail')"
    >
      <template #icon>
        <empty-folder></empty-folder>
      </template>
      <template #default>
        <sm-button
          class="requests-view__no-accounts-button--no-data"
          type="primary"
          @click="handleAddNewIdent()"
        >
          {{ t('connect_personal_account') }}
        </sm-button>
      </template>
    </sm-no-data>

    <add-ident-modal v-model="showAddIdentModal" />

    <sm-no-data
      v-if="accounts.length && !requestsList.length"
      :title="t('no_requests')"
      :text="t('no_requests_description')"
    >
      <template #icon>
        <access-request />
      </template>

      <template #default>
        <sm-button
          type="primary"
          class="requests-warning__button"
          @click="handleCreateRequest()"
        >{{ t('buttons.create_request') }}</sm-button>
      </template>
    </sm-no-data>

    <sm-no-data
      v-if="requestsList.length && !showClosedRequests && !filteredRequests.length"
      :title="t('all_requests_closed')"
      :text="t('all_requests_closed_description')"
    >
      <template #icon>
        <access-request />
      </template>

      <template #default>
        <sm-button
          type="primary"
          class="requests-warning__button"
          @click="handleCreateRequest()"
        >{{ t('buttons.create_request') }}</sm-button>
      </template>
    </sm-no-data>

    <div
      v-if="requestsList.length"
      class="requests-view__requests"
    >
      <sm-requests-list
        :list="filteredRequests"
        :show-creating-button="showCreatingButton"
      />
    </div>
  </section>
</template>

<i18n src="@/views/requests/messages.json"></i18n>

<script lang="ts" setup>
import { ISegmentedButtonSetClickEmitProps, ISegmentedButtonItem } from '@/@types/components/ui/buttons'
import { NullableStringType, ITab } from '@/@types/components/ui/tabs'
import { IRequest } from "@/@types/components/requests";
import { IRequestInfo } from '@/@types/api/requests'
import { IAccountingInfo } from '@/@types/api/accounting';

import { computed, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';

import { useAddIdent } from '@/composables/useAddIdent'

import { isMobile as isMobileChecker } from '@/utils/deviceDetect';

import SegmentedButtonSet from '@/components/ui/buttons/SegmentedButton/SegmentedButtonSet.vue';
import SmRequestsList from '@/components/requests/SmRequestsList/SmRequestsList.vue'
import SmTabs from '@/components/ui/SmTabs/SmTabs.vue'
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmNoData from '@/components/common/SmNoData/SmNoData.vue';
import AccessRequest from '@/components/illustrations/AccessRequest.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import EmptyFolder from '@/components/illustrations/EmptyFolder.vue';
import AddIdentModal from '@/components/common/AddIdent/AddIdentModal.vue';

import '@/views/requests/style.scss'

// Global

const { t } = useI18n();
const router = useRouter();
const route = useRoute()
const store = useStore();
const { showAddIdentModal, handleAddNewIdent } = useAddIdent();

// Data 

const isLoading = ref<boolean>(true)
const filterButtons = ref<ISegmentedButtonItem[]>([
  {
    content: t('buttons.no_closed'),
    value: true
  },
  {
    content: t('buttons.closed'),
    value: false
  }
])
const activeTab = ref<NullableStringType>(0)
const tabList = ref<ITab[]>([
  { id: 0, title: t('buttons.no_closed') },
  { id: 1, title: t('buttons.closed') },
])
const requestsList = ref<IRequest[] | []>([])
const isMobile = ref<boolean>(false)

// Computed
const accounts = computed(
  (): IAccountingInfo[] => store.state.accounting.info?.Data || [],
);

const showClosedRequests = computed((): number => (
  filterButtons
    .value
    .findIndex((item) => item.value)
))

const filteredRequests = computed((): IRequest[] | [] => {
  const flag = (isMobile.value) ? activeTab.value : showClosedRequests.value;

  return (flag)
    ? requestsList.value.filter((request: IRequest) => request.isClosed)
    : requestsList.value.filter((request: IRequest) => !request.isClosed)
})

const showCreatingButton = computed((): boolean => (
  !((isMobile.value) ? activeTab.value : showClosedRequests.value)
))

// Methods

/**
 * Фильтрация списка заявок
 * @param {number} event.index Index кнопки
 */
const handleFilter = ({ index }: ISegmentedButtonSetClickEmitProps) => {
  console.log('index:', index);

  router.push({
    query: {
      tab: index
    }
  })

  setFilter(index)
}

const setFilter = (index: number) => {
  if (showClosedRequests.value === index) return

  filterButtons
    .value
    .map((item, i) => {
      if (i === index) {
        item.value = true
        return
      }

      item.value = false
    })
}

const fetchData = async () => {
  isLoading.value = true

  try {
    const result = await store.dispatch("requests/getRequestList");

    requestsList.value = result
      .Requests
      ?.map((request: IRequestInfo): IRequest => ({
        date: request.Added,
        requestId: request.ID,
        requestNumber: request.RequestNumber,
        type: request.TypeName,
        status: request.Status,
        statusId: request.StatusID,
        isReaded: request.IsReadedByClient,
        isClosed: request.IsClosed
      })) || []
  } catch (error) {
    throw Error(`Ошибка получения списка заявок: ${error}`);
  } finally {
    isLoading.value = false
  }
}

const setMoblieView = () => {
  isMobile.value = isMobileChecker()
}

const handleCreateRequest = async () => {
  try {
    const result = await store.dispatch('accounting/fetchInfo');

    if (result.Data.length) {
      router.push({ name: 'NewRequest' });

      return;
    }
  } catch (error) {
    throw Error(`Ошибка получения списка лицевых счетов: ${error}`);
  }
}

/**
 * Инициализация страницы
 */
const initPage = async () => {
  fetchData();
  setMoblieView();
  setFilter(+(route.query.tab || 0));
}

// Hooks

onMounted(() => {
  window.addEventListener('resize', setMoblieView)
})

onUnmounted(() => {
  window.removeEventListener('resize', setMoblieView)
})

initPage();
</script>