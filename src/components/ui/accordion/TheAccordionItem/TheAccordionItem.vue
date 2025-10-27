<template>
  <div class="accordion-item">
    <div
      class="accordion-item__top"
      @click="handleToggle()"
    >
      <p class="accordion-item__title">{{ props.title }}</p>
      <sm-icon
        name="ChevronDown"
        width="24"
        height="24"
        class="accordion-item__icon"
        :class="{ open: isOpen }"
      />
    </div>
    <div
      class="accordion-item__body"
      v-show="isOpen"
    >
      <p class="accordion-item__text">{{ props.text }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import { IAccordionItem } from '@/@types/components/ui/accordion';

import '@/components/ui/accordion/TheAccordionItem/style.scss';

// [START] Props
const props = withDefaults(defineProps<IAccordionItem>(), {
  title: null,
  text: null,
});
// [END] Props

const isOpen = ref(false);

// [START] Methods
const handleToggle = (): void => {
  isOpen.value = !isOpen.value;
};
// [END] Methods
</script>
