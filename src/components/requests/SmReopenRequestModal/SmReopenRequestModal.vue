<template>
  <sm-modal
    v-model="show"
    :title="modalTitle"
    class="reopen-request-modal"
    :show-close="false"
  >
    <template #body>
      <sm-textarea-alt
        v-model="message"
        :label="t('label_reason')"
        :error="error"
        auto-height
      />
    </template>

    <template #footer>
      <div class="reopen-request-modal__footer">
        <sm-button
          type="secondary"
          size="middle"
          @click="handleCloseModal()"
        >
          {{ t('buttons.cancel') }}
        </sm-button>
        <sm-button
          type="primary"
          size="middle"
          @click="handleConfirm()"
        >
          {{ t('buttons.confirm') }}
        </sm-button>
      </div>
    </template>
  </sm-modal>
</template>

<i18n src="@/components/requests/SmReopenRequestModal/messages.json"></i18n>

<script lang="ts" setup>
import { ref, computed } from "vue";
import { useI18n } from 'vue-i18n';

import SmModal from '@/components/ui/SmModal/SmModal.vue'
import SmTextareaAlt from "@/components/ui/form/SmTextareaAlt/SmTextareaAlt.vue";
import SmButton from "@/components/ui/buttons/SmButton/SmButton.vue"

import '@/components/requests/SmReopenRequestModal/style.scss';

// Declare

type IsShowModal = boolean;

// Composables

const { t } = useI18n()

// Props

const props = defineProps<{
  modelValue: IsShowModal;
  accessCode: string;
  requestNumber?: string;
}>()

// Emits

const emits = defineEmits<{
  (e: 'update:modelValue', value: IsShowModal): void;
  (e: 'reopenRequest', message: string): void;
}>();

// Data

const message = ref<string>('')
const error = ref<string>('')

// Computed

const show = computed((): IsShowModal => props.modelValue);
const modalTitle = computed((): string => `Переоткрыть заявку № ${props.requestNumber}`)

// Methods

const handleCloseModal = () => {
  clearForm();

  emits('update:modelValue', false);
};

const handleConfirm = () => {
  if (validationForm()) {
    emits('reopenRequest', message.value);
    emits('update:modelValue', false);

    clearForm();
  } else {
    error.value = t('errors.describe_reason')
  }
}

const validationForm = () => {
  if (!message.value.trim().length) {
    return false
  }

  return true
}

const clearForm = () => {
  message.value = '';
  error.value = '';
}
</script>