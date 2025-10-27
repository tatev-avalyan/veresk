<template>
  <sm-modal
    v-model="show"
    title="Введите номер телефона"
    class="phone-form"
    @close="handleCloseModal"
  >
    <template #body>
      <sm-input
        v-model="phone"
        label="Телефон"
        type="phone"
        autocomplete="phone"
      />
    </template>

    <template #footer>
      <div class="phone-form__footer">
        <sm-button
          type="primary"
          size="big"
          class="phone-form__button"
          @click="handleSendPhone"
        >
          Отправить
        </sm-button>
      </div>
    </template>
  </sm-modal>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';

import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmInput from '@/components/ui/form/SmInput/SmInput.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import '@/components/common/SmChat/style.scss';

// [START] Types and interfaces
type IsShowModal = boolean;
type Phone = string;
// [END] Types and interfaces

// [START] Props
const props = withDefaults(
  defineProps<{
    modelValue: IsShowModal;
  }>(),
  {
    modelValue: false,
  },
);
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'send', value: string): void;
}>();
// [END] Emits

// [START] Variables
const phone = ref<Phone>('');
// [END] Variables

// [START] Computed
const show = computed((): IsShowModal => props.modelValue);
// [END] Computed

// [START] Methods
const handleCloseModal = () => {
  emits('update:modelValue', false);
};

const handleSendPhone = () => {
  emits('send', phone.value);
};
// [END] Methods
</script>
