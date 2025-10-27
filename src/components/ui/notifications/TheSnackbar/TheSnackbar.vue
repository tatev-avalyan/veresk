<template>
  <div :class="['snackbar', classList]">
    <p
      class="snackbar__message"
      v-html="message"
    ></p>

    <div class="snackbar__controls">
      <SmTextButton
        v-if="action"
        type="primary"
        class="snackbar__action"
        @click="handleAction"
      >
        {{ action.title }}
      </SmTextButton>

      <sm-icon
        v-if="showClose"
        name="Cross"
        size="12"
        class="snackbar__icon"
        @click="handleClose"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted } from 'vue';

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import { ISnackbarProps } from '@/@types/components/ui/notifications';

import '@/components/ui/notifications/TheSnackbar/style.scss';

// [START] Props
const props = defineProps<ISnackbarProps>();
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'close'): void;
}>();
// [END] Emits

// [START] Variables
const timer = ref<number | ReturnType<typeof setTimeout>>(-1);
const startedAt = ref<number>(0);
// [END] Variables

// [START] Computed
const classList = computed(() => (props.vertical ? ' snackbar--vertical' : ''));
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
const handleAction = () => {
  props.action?.handler();
};

const handleClose = () => {
  emits('close');
};
// [END] Methods
</script>
