<template>
  <div class="chat-header">
    <div class="chat-header__operator">
      <div class="chat-header__avatar">
        <img
          :src="avatarPath"
          :alt="avatarAlt"
        />
      </div>
      <div class="chat-header__title">
        <p class="chat-header__operator-name">
          {{ operatorLabelText }}
        </p>
        <p class="chat-header__subtitle">
          {{ operatorSubtitle }}
        </p>
      </div>
    </div>

    <div class="chat-header__data">
      <sm-tag
        v-if="props.status"
        :type="props.statusType"
      >
        {{ props.status }}
      </sm-tag>

      <ul class="chat-header__fieldset">
        <!-- Используем v-for для отображения динамических полей -->
        <li
          v-for="field in filteredFields"
          :key="field.label"
          class="chat-header__filed"
        >
          <span class="chat-header__filed-label">{{ field.label }}</span>
          {{ field.value }}
        </li>
      </ul>
    </div>

    <sm-icon-button
      v-if="props.requestChat"
      icon-name="dots"
      class="chat-header__detail-button"
      @click="showDetailRequestInfoModal = true"
    />
  </div>

  <sm-chat-detail-request-info-modal
    v-if="props.requestChat"
    v-model="showDetailRequestInfoModal"
    :date="props.date"
    :fields="props.detailInfo"
    :status="status"
  ></sm-chat-detail-request-info-modal>
</template>

<script lang="ts" setup>
import { IHeaderProps, IStatus } from '@/@types/components/chat';

import { ref, computed } from 'vue';

import SmIconButton from '@/components/ui/buttons/SmIconButton/SmIconButton.vue';
import SmChatDetailRequestInfoModal from '@/components/common/SmChat/SmChatDetailRequestInfoModal.vue'

import SmTag from '@/components/ui/SmTag/SmTag.vue';
import avatar from '@/assets/images/operatorAvatar.svg';

// Props

const props = withDefaults(defineProps<IHeaderProps>(), {});

// Data

const showDetailRequestInfoModal = ref<boolean>(false);

// Вычисляемые свойства для определения пути и альтернативного текста аватара
const avatarPath = computed(() => props.operator?.avatarPath || avatar);
const avatarAlt = computed(
  () => props.operator?.name || 'Оператор технической поддержки',
);

// Вычисляемое свойство для имени оператора с учетом контекста
const operatorName = computed(() =>
  props.requestChat ? props.operator?.name || '' : 'технической поддержки',
);

// Вычисляемое свойство для подзаголовка оператора
const operatorSubtitle = computed(
  () => props.operator?.subtitle || 'Онлайн 24 часа',
);

// Определение динамических полей для списка
const fields = [
  { label: '№', value: props.requestNumber, condition: props.requestNumber },
  { label: 'Тема:', value: props.requestTheme, condition: props.requestTheme },
];

// Используем вычисляемое свойство для фильтрации полей на основе условий
const filteredFields = computed(() =>
  fields.filter((field) => field.condition),
);

// Вычисляемое свойство для текста оператора с учетом контекста
const operatorLabelText = computed(() => `Оператор ${operatorName.value}`);

const status = computed((): IStatus => ({
  status: props.status,
  statusType: props.statusType
}))
</script>
