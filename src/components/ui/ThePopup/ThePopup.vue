<template>
  <Transition name="popup">
    <div
      v-show="props.show"
      class="popup"
    >
      <div class="popup__icon">
        <sm-icon
          name="Cross"
          @click="handleClose"
        />
      </div>

      <div class="popup__body">
        <slot></slot>
      </div>
    </div>
  </Transition>
</template>

<script lang="ts" setup>
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/ThePopup/style.scss';

interface IProps {
  show?: boolean;
}

const props = withDefaults(defineProps<IProps>(), {
  show: false,
});

const emits = defineEmits<{
  (e: 'close'): void;
}>();

const handleClose = () => {
  emits('close');
};
</script>
