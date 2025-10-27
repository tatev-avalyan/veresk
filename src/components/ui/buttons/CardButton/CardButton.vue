<template>
  <div
    class="card-button"
    :class="{ 'card-button--disabled': props.disabled }"
    @click="handleClick"
  >
    <div class="card-button__inner">
      <sm-second-button
        type="primary"
        :disabled="props.disabled"
      >
        {{ text }}
      </sm-second-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';

import { ICardButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/CardButton/style.scss';

// [START] Props
const props = withDefaults(defineProps<ICardButtonProps>(), {
  text: '',
  disabled: false,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'click'): void;
}>();
// [END] Emits

// [START] Methods
const handleClick = (): void => emits('click');
// [END] Methods
</script>
