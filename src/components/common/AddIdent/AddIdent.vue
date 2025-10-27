<template>
  <card-button
    :text="t('add_personal_account')"
    @click="handleOpenAddIdentModal"
  />
  <add-ident-modal
    v-model="showModal"
    @addAccountByIdent="emits('addAccountByIdent')"
  />
</template>

<i18n src="@/components/common/AddIdent/messages.json"></i18n>
<script lang="ts" setup>
import '@/components/common/AddIdent/style.scss';

import { ref, defineEmits } from 'vue';
import { useI18n } from 'vue-i18n';

import CardButton from '@/components/ui/buttons/CardButton/CardButton.vue';
import AddIdentModal from '@/components/common/AddIdent/AddIdentModal.vue';

const { t } = useI18n();

// [START] Emits
const emits = defineEmits<{
  (e: 'addAccountByIdent'): void;
}>();
// [END] Emits

// [START] Variables
const showModal = ref(false);
// [END] Variables

// [START] Methods
const handleOpenAddIdentModal = () => {
  showModal.value = true;
};
// [END] Methods
</script>
