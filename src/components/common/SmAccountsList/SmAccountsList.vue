<template>
  <ul class="cards-list">
    <li class="cards-list__item">
      <add-ident @add-account-by-ident="handleUpdateAccountsList" />
    </li>
    <li
      v-for="item in filteredAccountsList"
      :key="item.id"
      class="cards-list__item"
    >
      <sm-pay-ident-card
        :item="item"
        @check-card="handleCheckIdent"
      />
    </li>
  </ul>

  <the-popup
    :show="showCheckedIdentsMessage"
    class="profile-idents-popup"
    @close="handleCloseCheckedIdentsMessage"
  >
    <p class="profile-idents-popup__content">
      {{ checkedIdentsCountMessage }}
    </p>

    <SmTextButton
      type="error"
      @click="handleShowDeleteIdentsModal"
    >{{
      t('delete_personal_accounts')
      }}</SmTextButton>
  </the-popup>

  <sm-modal
    class="modal-delete"
    v-model="showDeleteIdentsModal"
    :title="t('personal_accounts_deleting')"
  >
    <template #body>
      <p>{{ t('delete_personal_accounts_warning') }}</p>
    </template>
    <template #footer>
      <div class="modal-delete-action">
        <sm-button
          type="error"
          class="modal-delete-action__button"
          :loading="isLoadingDeleteIdents"
          @click="handleDeleteIdents"
        >{{ t('delete_personal_accounts') }}</sm-button>
      </div>
    </template>
  </sm-modal>
</template>

<i18n src="@/components/common/SmAccountsList/messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { ref, computed, inject, watch } from 'vue';

// Composables
import { useI18n } from 'vue-i18n';
import { useStore } from 'vuex';
import { useUser } from '@/composables/useUser';

// Components
import AddIdent from '@/components/common/AddIdent/AddIdent.vue';
import SmPayIdentCard from '@/components/common/SmPayIdentCard/SmPayIdentCard.vue';
import ThePopup from '@/components/ui/ThePopup/ThePopup.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

// Types
import { IDeleteAccountByIdentPayload } from '@/@types/api/user';
import { IAccountsListItemProcessed } from '@/@types/components/accountList'

// Styles
import '@/components/common/SmAccountsList/styles.scss'

// Composables

const store = useStore();
const { t } = useI18n();
const user = useUser();
const notifications: any = inject('notifications-plugin');

// Props

const props = withDefaults(defineProps<{
  list: IAccountsListItemProcessed[]
  filter?: string
}>(), {
  list: () => [],
  filter: ''
})

// Emits

const emits = defineEmits<{
  (e: 'updateAccounts'): void
  // (e: 'checkIdent', checkItem: ICheckItem)
}>()

// Data

const accountListProcessed = ref<IAccountsListItemProcessed[]>([]);
const showDeleteIdentsModal = ref(false);
const showCheckedIdentsMessage = ref(false);
const isLoadingDeleteIdents = ref(false);
const checkedIdentsCount = ref(0);

// Computed
const filteredAccountsList = computed((): IAccountsListItemProcessed[] => {
  const accountsList = accountListProcessed.value || [];

  if (!props.filter) return accountsList;

  return accountsList.filter((account) => account.ident === props.filter);
});


const checkedIdentsCountMessage = computed(() => {
  return `${t('selected')}: ${checkedIdentsCount.value}`;
});

watch(
  () => props.list,
  () => {
    accountListProcessed.value = props.list;
  });

// Methods

const handleUpdateAccountsList = () => {
  emits('updateAccounts')
}

const handleCheckIdent = (checkItem: {
  value: boolean;
  ident: string;
}): void => {
  accountListProcessed.value = accountListProcessed.value.map(
    (item: IAccountsListItemProcessed) => {
      if (item.ident !== checkItem.ident) return item;
      return {
        ...item,
        isChecked: checkItem.value,
      };
    },
  );

  const checkedItems = accountListProcessed.value.filter(
    (item) => item.isChecked,
  ).length;

  if (checkedItems === 0) {
    showCheckedIdentsMessage.value = false;
    return;
  }

  checkedIdentsCount.value = checkedItems;
  showCheckedIdentsMessage.value = true;
};

const handleCloseCheckedIdentsMessage = (): void => {
  showCheckedIdentsMessage.value = false;
};

const handleShowDeleteIdentsModal = (): void => {
  showCheckedIdentsMessage.value = false;
  showDeleteIdentsModal.value = true;
};

const handleDeleteIdents = async () => {
  try {
    isLoadingDeleteIdents.value = true;

    const identsList = accountListProcessed.value
      .filter((item) => item.isChecked)
      .map((item) => item.ident);

    const uniqueIdents = Array.from(new Set(identsList));

    uniqueIdents.forEach(async (ident) => {
      const payload: IDeleteAccountByIdentPayload = { ident };
      const result = await user.deleteAccountByIdent(payload);

      const { isSucceed } = result;

      if (isSucceed) {
        try {
          await store.dispatch('meters/fetchList');
          await store.dispatch('accounting/fetchInfo');
        } catch (error) {
          throw Error(`Ошибка получения списка лицевых счетов: ${error}`);
        } finally {
          showDeleteIdentsModal.value = false;
          emits('updateAccounts');
        }
      }
    });
  } catch (error) {
    notifications
      .createPush({
        type: 'error',
        message: error,
        duration: 3000,
      });
    showCheckedIdentsMessage.value = false;
  } finally {
    isLoadingDeleteIdents.value = false;
  }
};

// Hooks

// eslint-disable-next-line vue/no-setup-props-destructure
accountListProcessed.value = props.list;
</script>