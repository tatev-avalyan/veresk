<template>
  <sm-modal
    v-model="show"
    @close="handleCloseModal"
    :title="t('adding_a_personal_account')"
  >
    <template #body>
      <add-ident-form
        @addAccountByIdent="handleAddAccountByIdent"
        @closeModal="handleCloseModal"
      />
    </template>
  </sm-modal>
</template>
<i18n src="@/components/common/AddIdent/messages.json"></i18n>
<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import SmModal from '@/components/ui/SmModal/SmModal.vue';
import AddIdentForm from '@/components/common/AddIdent/AddIdentForm.vue';

const { t } = useI18n();

// [START] Types and interfaces
type IsShowModal = boolean;
interface IProps {
  modelValue: IsShowModal;
}
// [END] Types and interfaces

// [START] Variables
// [END] Variables

// [START] Props
const props = withDefaults(defineProps<IProps>(), {
  modelValue: false,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'addAccountByIdent'): void;
}>();
// [END] Emits

// [START] Computed
const show = computed((): IsShowModal => props.modelValue);
// [END] Computed

// [START] Methods
const handleCloseModal = (): void => {
  emits('update:modelValue', false);
};

const handleAddAccountByIdent = (): void => {
  emits('update:modelValue', false);

  setTimeout(() => {
    emits('addAccountByIdent');
  }, 1500);
};
// [END] Methods
</script>
