<template>
  <form
    class="add-ident-form"
    @submit.prevent="handleAddAccountByIdent"
  >
    <template v-if="stage === 1">
      <sm-select
        v-if="addAccountByIdentOptions.promtClientBaseID"
        v-model="form.clientBaseID"
        :options="clientBases"
        :label="t('add_ident_city')"
        type="text"
        search
        class="add-ident-form__input"
      />

      <sm-input
        v-model="form.ident"
        :label="t('personal_account_number')"
        type="text"
        :hint="t('adding_a_personal_account_hint')"
        class="add-ident-form__input"
      />

      <sm-select
        v-if="prefixes.length"
        v-model="selectedPrefix"
        :options="prefixes"
        :label="t('add_ident_management_company')"
        type="text"
        class="add-ident-form__input"
      />

      <sm-input
        v-if="addAccountByIdentOptions.promtBillAmount"
        v-model.number="form.billAmount"
        :label="t('add_ident_bill_sum')"
        :hint="t('add_ident_bill_sum_hint')"
        placeholder="1000"
        class="add-ident-form__input"
      />
    </template>
    <template v-else>
      <sm-input
        v-if="addAccountByIdentOptions.promtPinCode"
        v-model="form.pinCode"
        :label="promtPinCodeLabel"
        :hint="promtPinCodeMessage"
        :maskOptions="{ mask: promtPinCodeMaskOptions }"
        type="text"
        class="add-ident-form__input"
      />
    </template>
    <div class="add-ident-form__buttons">
      <slot name="button"></slot>
      <sm-button
        nativeType="submit"
        type="primary"
        class="add-ident-form__button"
        :loading="isLoadingAddAccountByIdent"
        :disabled="isDisabledButton"
      >{{ t('add_button') }}</sm-button>
    </div>
  </form>
</template>
<i18n src="@/components/common/AddIdent/messages.json"></i18n>
<script
  lang="ts"
  setup
>
import '@/components/common/AddIdent/style.scss';
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types';
import { IAddAccountByIdentResult } from '@/@types/api/user'

import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import { ref, reactive, computed, defineEmits, inject } from 'vue';
import { useStore } from 'vuex';
import { useConfig } from '@/composables/config';
import { useUser } from '@/composables/useUser';
import { useI18n } from 'vue-i18n';

const { addAccountByIdent, getClientBases, getAccountPrefixes } = useUser();
const { t } = useI18n();
const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

// [START] Emits
const emits = defineEmits<{
  (e: 'addAccountByIdent'): void;
}>();
// [END] Emits

// [START] Types and interfaces
interface IForm {
  ident: string;
  pinCode: string;
  clientBaseID: number | null;
  billAmount: string | undefined;
}
// [END] Types and interfaces

// [START] Data
const store = useStore();

const { getAppSettings } = useConfig();

const appSettings = getAppSettings();
const addAccountByIdentOptions = appSettings?.AddAccountByIdentOptions;

const prefixes = store.getters['user/getAccountPrefixes'];
const clientBases = store.getters['user/getClientBases'];

const form = reactive<IForm>({
  ident: '',
  pinCode: '',
  clientBaseID: null,
  billAmount: '',
});

const stage = ref<number>(1);
const isLoadingAddAccountByIdent = ref<boolean>(false);
const selectedPrefix = ref<string>('');
// [END] Data

// [START] Computed
const isRostovZKH = computed((): boolean => {
  return window.appSettings?.apiUrl.split('/').includes('rostov-zkh') || false;
});

const promtPinCodeMessage = computed((): string => {
  return isRostovZKH.value
    ? t('six_digits_code_from_bill_message')
    : t('code_from_bill_message');
});

const promtPinCodeLabel = computed((): string => {
  const pinCodeFieldName = addAccountByIdentOptions.pinCodeFieldName;

  return isRostovZKH.value ? t('access_code_from_bill') : pinCodeFieldName;
});

const promtPinCodeMaskOptions = computed((): string => {
  return isRostovZKH.value ? '######' : '####';
});

const isDisabledButton = computed((): boolean => {
  const promtBillAmount = addAccountByIdentOptions.promtBillAmount;

  if (!form.pinCode && stage.value === 2) return true;

  if (
    !form.ident ||
    (promtBillAmount && !form.billAmount) ||
    (prefixes.length && !selectedPrefix.value)
  )
    return true;

  return false;
});
// [END] Computed

// [START] Methods
const handleAddAccountByIdent = async () => {
  if (stage.value === 1 && addAccountByIdentOptions.promtPinCode) {
    stage.value = 2;
    return;
  }

  if (!form.ident.length) return;

  isLoadingAddAccountByIdent.value = true;

  const formData = selectedPrefix.value
    ? { ...form, ident: selectedPrefix.value + form.ident }
    : form;

  try {
    const result = await addAccountByIdent(formData);

    await store.dispatch('accounting/fetchInfo');
    await store.dispatch('meters/fetchList');

    const { accounts, errorCode }: { accounts?: IAddAccountByIdentResult[], errorCode?: string } = result;

    const errorMessages = {
      AI_AccountNotFound: 'personal_account_not_found',
      AI_SyncFailed: 'personal_account_not_found',
      AI_AccountIsAlreadyAdded: 'personal_account_already_added',
    };

    if (errorCode) {
      const messageKey = errorMessages[errorCode] || 'error';

      createPush({
        type: 'error',
        message: t(messageKey),
        duration: 3000,
      });
    }


    if (accounts && accounts.length) {
      createPush({
        type: 'success',
        message: `${t('personal_account')} №${form.ident} ${t(
          'successfully_added',
        )}`,
        duration: 1500,
      });

      emits('addAccountByIdent');
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: error,
      duration: 3000,
    });
    // emits('closeModal');
  } finally {
    stage.value === 1;
    isLoadingAddAccountByIdent.value = false;
  }
};

getAccountPrefixes();

if (addAccountByIdentOptions?.promtBillAmount) {
  getClientBases();
}
// [END] Methods
</script>
