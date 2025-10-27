<template>
  <div class="accordion">
    <TheAccordionItem
      v-for="(item, index) in props.items"
      :key="`accordion-item-${index}`"
      v-bind="item"
    />
  </div>
</template>

<script lang="ts" setup>
import TheAccordionItem from '@/components/ui/accordion/TheAccordionItem/TheAccordionItem.vue';

import { IAccordion } from '@/@types/components/ui/accordion';

import '@/components/ui/accordion/TheAccordion/style.scss';

// [START] Props
const props = withDefaults(defineProps<IAccordion>(), {
  items: () => [],
});
// [END] Props
</script>
