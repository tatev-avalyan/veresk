<template>
  <div class="no-data">
    <slot name="title">
      <h3 v-if="props.title">
        {{ props.title }}
      </h3>
    </slot>
    <slot name="text">
      <p
        v-if="props.text"
        v-html="props.text"
      ></p>
    </slot>
    <slot name="icon"> </slot>
    <slot></slot>
  </div>
</template>

<script
  lang="ts"
  setup
>
import './style.scss';

const props = defineProps<{
  title: string;
  text?: string;
}>();
</script>
