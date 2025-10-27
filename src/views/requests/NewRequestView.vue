<template>
  <sm-loader v-if="isLoading" />

  <section
    v-else
    class="new-request"
  >
    <sm-breadcrumbs :items="breadcrumbs" />

    <div class="view__header new-request__header">
      <h1 class="view__title">{{ t('view_title') }}</h1>
    </div>

    <sm-emergency-banner
      v-if="appSettings.showEmergencyPhoneOnRequest"
      class="new-request__banner"
    ></sm-emergency-banner>

    <form class="new-request__form">
      <sm-select
        v-model="form.ident"
        :options="identList"
        :label="t('form.ident_label')"
        class="new-request__field new-request__field--ident"
        :error="identError"
      ></sm-select>

      <sm-alert
        v-if="filteredEmergencyWorks.length"
        type="error"
        class="new-request__emergency-alert"
        :title="t('emergency_works.header')"
      >
        <p>{{ t('emergency_works.description') }}</p>
        <br />
        <template
          v-for="(work, index) in filteredEmergencyWorks"
          :key="index"
        >
          <p>
            <strong>{{ t('emergency_works.dateStart') }}: </strong>
            <span>{{ work.formatedDateStart }}</span>
          </p>
          <p>
            <strong>{{ t('emergency_works.dateEnd') }}: </strong>
            <span>{{ work.formatedDateEnd }}</span>
          </p>
        </template>
      </sm-alert>

      <sm-select
        v-model="form.typeID"
        :options="requestTypes"
        :label="t('form.type_label')"
        class="new-request__field new-request__field--type"
        :error="requestTypeError"
      ></sm-select>

      <sm-select
        v-if="showSubtypeSelector"
        v-model="form.subTypeID"
        :options="requestSubTypes"
        :label="t('form.sub_type_label')"
        class="new-request__field new-request__field--type"
      ></sm-select>

      <sm-select
        v-if="showDetailSubtypeSelector"
        v-model="form.detailSubTypeID"
        :options="requestDetailSubTypes"
        :label="t('form.detail_sub_type_label')"
        class="new-request__field new-request__field--type"
      ></sm-select>

      <sm-textarea-alt
        v-model="form.text"
        :label="t('form.description_label')"
        :error="requestTextError"
        class="new-request__field new-request__field--description"
        auto-height
      ></sm-textarea-alt>

      <div class="new-request__attachmets-wrap">
        <p class="new-request__arrachments-text">
          {{ t('form.file_attach_warning') }}
        </p>

        <sm-input-file
          v-model="files"
          :accept="allowFileTypes"
          :maxSize="10485768"
          :max-file-number="5"
          multiply
          @change="handleChangeFiles"
        ></sm-input-file>
      </div>
    </form>

    <sm-button
      type="primary"
      class="new-request__create-button"
      @click="handleCreateRequest"
    >
      {{ t('buttons.create_request') }}
    </sm-button>
  </section>
</template>

<i18n src="@/views/requests/messages.json"></i18n>

<script
  lang="ts"
  setup
>
// Modules
import { computed, ref, inject, watch } from "vue";

// Composables
import { useI18n } from 'vue-i18n';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

import { useConfig } from '@/composables/config';
import { useEmergencyWorks } from '@/composables/useEmergencyWorks';

// Components
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmEmergencyBanner from '@/components/requests/SmEmergencyBanner/SmEmergencyBanner.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
import SmTextareaAlt from '@/components/ui/form/SmTextareaAlt/SmTextareaAlt.vue';
import SmInputFile from '@/components/ui/form/SmInputFile/SmInputFile.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmAlert from "@/components/ui/SmAlert/SmAlert.vue";

// Types
import { IRequestType, IIDResult } from "@/@types/api/requests";
import { ISelectOption } from "@/@types/components/ui/forms";
import { IFileData } from '@/@types/common';
import { IAccountAccountingInfo, IAccountingInfo } from '@/@types/api/accounting';
import { IAppSetting } from '@/@types/config';
import { IEmergencyWork } from '@/@types/common';

// Styles
import '@/views/requests/style.scss'

// Declare

interface IRequestTypeAlt extends IRequestType, ISelectOption { }
interface IAccountingInfoAlt extends IAccountingInfo, ISelectOption { }

// Composables

const { t } = useI18n()
const store = useStore()
const router = useRouter();
const { getAppSettings } = useConfig();
const { fetchEmergencyWorksList } = useEmergencyWorks();

// Injections

const { createPush }: any = inject('notifications-plugin');

// Data

const isLoading = ref<boolean>(true)
const breadcrumbs = ref([
  {
    text: t('breadcrumbs.requests'),
    route: { name: 'Requests', query: { tab: 0 } },
  },
  {
    text: t('breadcrumbs.new_request'),
  },
])
const form = ref<{
  ident: string | null
  typeID: number | null
  subTypeID: number | null
  detailSubTypeID: number | null
  text: string
}>({
  ident: null,
  typeID: null,
  subTypeID: null,
  detailSubTypeID: null,
  text: ''
})
const requestTypes = ref<IRequestTypeAlt[]>([])
const identList = ref<IAccountingInfoAlt[]>([])
const identError = ref<string>('')
const requestTypeError = ref<string>('')
const requestTextError = ref<string>('')
const filesHasErrors = ref<boolean>(false)
const files = ref<IFileData[]>([])
const allowFileTypes = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx']
const emergencyWorks = ref<IEmergencyWork[]>([]);

// Computed

const appSettings = computed((): IAppSetting => getAppSettings());

const showSubtypeSelector = computed((): boolean => !!form.value.typeID && !!requestSubTypes.value.length);
const showDetailSubtypeSelector = computed((): boolean => !!form.value.subTypeID && !!requestDetailSubTypes.value.length);

const requestSubTypes = computed((): IRequestTypeAlt[] => {
  if (form.value.typeID) {
    return requestTypes
      .value
      ?.find((type: IRequestType) => type.ID === form.value.typeID)
      ?.SubTypes
      ?.map((subType: IRequestType): IRequestTypeAlt => ({
        ...subType,
        title: subType.Name,
        value: subType.ID
      })) || []
  }

  return []
})

const requestDetailSubTypes = computed((): IRequestTypeAlt[] => {
  if (form.value.subTypeID) {
    return requestSubTypes
      .value
      ?.find((type: IRequestType) => type.ID === form.value.subTypeID)
      ?.SubTypes
      ?.map((detailSubType: IRequestType): IRequestTypeAlt => ({
        ...detailSubType,
        title: detailSubType.Name,
        value: detailSubType.ID
      })) || []
  }

  return []
});

const filteredEmergencyWorks = computed((): IEmergencyWork[] => {
  const selectedIdentId = form.value.ident;

  if (!selectedIdentId) return [];

  const account: IAccountingInfoAlt | null = identList.value
    .find((item) => {
      return item.Ident === selectedIdentId
    }) || null;

  return emergencyWorks.value.filter((item: any) => {
    if (selectedIdentId) {
      return !!(item.AccountIds.includes(account?.AccountID))
    }
    return true;
  });
});

// Watch

watch(
  () => form.value.typeID,
  (val, oldVal) => {
    if (val !== oldVal) {
      form.value.subTypeID = null
      form.value.detailSubTypeID = null
    }
  }
)

watch(
  () => form.value.subTypeID,
  (val, oldVal) => {
    if (val !== oldVal) {
      form.value.detailSubTypeID = null
    }
  }
)

// Methods

const checkValidation = (): boolean => {
  identError.value = ''
  requestTypeError.value = ''
  requestTextError.value = ''

  if (!form.value.ident) {
    identError.value = t('errors.select_ident')
    return false
  }

  if (!form.value.typeID) {
    requestTypeError.value = t('errors.select_type')
    return false
  }

  if (!form.value.text) {
    requestTextError.value = t('errors.describe_issue')
    return false
  }

  if (filesHasErrors.value) {
    return false
  }

  return true
}

const sendFiles = async (requestId: number) => {
  await Promise.all(
    files
      .value
      .map(async ({ file }: IFileData) => {
        const formData: FormData = new FormData();

        formData.append('requestId', String(requestId));
        formData.append('file', file);

        await store.dispatch('requests/sendFile', formData);
      })
  )
    .catch((error) => {
      createPush({
        type: 'error',
        message: `При отправке файлов произошла ошибка: ${error}`
      })
    })
}

const handleChangeFiles = ({ error }: { error: string[] }) => {
  filesHasErrors.value = false

  if (error.length) {
    filesHasErrors.value = true
  }
}

const handleCreateRequest = () => {
  if (!checkValidation()) return;

  isLoading.value = true;

  store.dispatch('requests/createRequest', form.value as any)
    .then((result: IIDResult) => {
      let pushDuration = 5000
      let timeout = 1000

      if (result.isSucceed) {
        if (files.value.length) {
          sendFiles(result.id)

          pushDuration = 5000 * files.value.length
          timeout = +(files.value.reduce((result, item) => (result + (item.originalSize || 0)), 0) / 1000)
        }

        createPush({
          type: 'success',
          message: t('pushes.request_has_been_created', [result.requestNumbers[0]]),
          duration: pushDuration
        })

        // Искусвенная задержка необходима потому, что изображения не успевают 
        // попасть в заявку
        setTimeout(() => {
          router.push({
            name: 'RequestDetail',
            params: {
              id: result.id
            }
          })
        }, timeout)
      } else {
        createPush({
          type: 'error',
          message: t('pushes.request_creating_error', [result.error]),
          duration: pushDuration
        })

        isLoading.value = false;
      }

    })
}

const fetchRequestsTypes = async () => {
  try {
    const result: IRequestType[] = await store.dispatch('requests/fetchRequestTypes');

    requestTypes.value = result
      .map((type): IRequestTypeAlt => ({
        ...type,
        title: type.Name,
        value: type.ID
      }));
  } catch (error) {
    console.error('Ошибка при получении типов заявки:', error);
  }
}

const fetchAccountingInfo = async () => {
  try {
    const result: IAccountAccountingInfo = await store.dispatch('accounting/fetchInfo');

    const uniqueAccounts = result
      .Data
      .filter((account, i, self) => (
        self
          .findIndex((text) => text.Address == account.Address) === i
      ));

    const filteredAccounts = uniqueAccounts
      .filter((account): boolean => (
        !store
          .getters['user/getAccountSettings'](account.AccountID)
          ?.HouseCantCreateRequests || false
      ));

    identList.value = filteredAccounts
      .sort((a, b) => +a.Ident - +b.Ident)
      .map((ident): IAccountingInfoAlt => ({
        ...ident,
        title: `(${ident.Ident}) ${ident.Address}`,
        value: ident.Ident
      }));
  } catch (error) {
    console.error('Ошибка при получении информации по учетной записи:', error);
  }
}

const fetchEmergencyWorks = async () => {
  emergencyWorks.value = await fetchEmergencyWorksList();
}

const init = (): void => {
  try {
    fetchRequestsTypes();

    fetchAccountingInfo();

    fetchEmergencyWorks();
  } catch (error) {
    console.error('Ошибка при инициализации:', error);
  } finally {
    isLoading.value = false;
  }
}

// Hooks

init();
</script>

<style
  lang="scss"
  scoped
>
.new-request__emergency-alert {
  margin-bottom: var(--b-margin);
}
</style>