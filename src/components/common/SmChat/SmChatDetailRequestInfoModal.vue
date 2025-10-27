<template>
  <sm-modal
    v-model="show"
    :title="`Заявка от ${props.date}`"
    class="detail-request-info-modal"
    @close="handleCloseModal"
  >
    <template #body>
      <sm-tag :type="status.statusType">{{ status.status }}</sm-tag>

      <sm-list :list="fields"></sm-list>
    </template>

    <template #footer>
      <div class="detail-request-info-modal__footer">
        <sm-button
          type="secondary"
          @click="handleCopyInfo()"
        >
          {{ t('copy_info_button') }}
        </sm-button>
      </div>
    </template>
  </sm-modal>
</template>

<i18n src="@/components/common/SmChat/messages.json"></i18n>

<script lang="ts" setup>
import { IDetailRequestInfo, IStatus } from '@/@types/chat'

import { computed } from 'vue'
import { useI18n } from 'vue-i18n';
import { copy } from '@/utils/clipboard'

import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmTag from '@/components/ui/SmTag/SmTag.vue';
import SmList from '@/components/ui/SmList/SmList.vue';

// Composables

const { t } = useI18n()

// [START] Types and interfaces
type IsShowModal = boolean;
// [END] Types and interfaces

// [START] Props
const props = defineProps<{
  modelValue: IsShowModal
  date?: string
  fields?: IDetailRequestInfo[]
  status: IStatus
}>();
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
}>();
// [END] Emits

// [START] Computed
const show = computed((): IsShowModal => props.modelValue);

const fields = computed(() => (
  props
    .fields
    .map((item) => ({
      title: item.name,
      subtitle: item.value
    }))
))
// [END] Computed

// [START] Methods
const handleCloseModal = () => {
  emits('update:modelValue', false);
};

const handleCopyInfo = () => {
  let infoString = `Статус: ${props.status.status}; `;

  infoString = infoString + `Дата создания: ${props.date}; `;

  infoString = infoString + props
    .fields
    .map((item) => `${item.name}: ${item.value}`)
    .join('; ');

  copy(infoString);
}
// [END] Methods
</script>
