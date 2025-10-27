<template>
  <div
    class="notification"
    :class="classList"
  >
    <div class="notification__body">
      <div class="notification__icon-column">
        <sm-icon
          :name="iconName"
          class="notification__icon"
        />
      </div>

      <slot name="default">
        <p
          class="notification__message"
          v-html="props.message"
        ></p>
      </slot>

      <div
        v-if="props.showClose"
        class="notification__close-column"
      >
        <div class="notification__icon-wrap">
          <sm-icon
            name="Cross"
            size="12"
            class="notification__close"
            @click="handleClose"
          />
        </div>
      </div>
    </div>

    <div class="notification__footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted } from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/notifications/ThePush/style.scss';

// [START] Types and interfaces
type Type = 'success' | 'error' | 'warning' | 'info';

export interface IProps {
  id: string;
  type: Type;
  message: string;
  footer: string;
  showClose?: boolean;
  duration?: number;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Emits
const emits = defineEmits<{ (e: 'close'): void }>();
// [END] Emits

// [START] Variables
const timer = ref<number | ReturnType<typeof setTimeout>>(-1);
const startedAt = ref(0);
// [END] Variables

// [START] Computed
const classList = computed(() => {
  const typeToClassMap = {
    success: ' notification--success',
    error: ' notification--error',
    warning: ' notification--warning',
    info: ' notification--info',
  };

  return typeToClassMap[props.type] || '';
});

const iconName = computed(() => {
  const typeToIconMap = {
    success: 'CheckCircle',
    error: 'AlertCircle',
    warning: 'AlertTriangle',
    info: 'AlertCircle',
  };

  return typeToIconMap[props.type] || 'AlertCircle';
});
// [END] Computed

// [START] Hooks
onMounted(() => {
  if (props.duration) {
    startedAt.value = Date.now();
    timer.value = setTimeout(handleClose, props.duration);
  }
});
// [END] Hooks

// [START] Methods
const handleClose = () => {
  emits('close');
};
// [END] Methods
</script>
