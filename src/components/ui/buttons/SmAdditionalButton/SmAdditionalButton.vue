<template>
  <template v-if="appTheme === 'dark'">
    <sm-text-button
      :type="props.type"
      :disabled="props.disabled"
    >
      <!-- {{ props.text }} -->
      <slot name="default"></slot>
    </sm-text-button>
  </template>

  <template v-else>
    <sm-second-button :disabled="props.disabled">
      <!-- {{ props.text }} -->
      <slot name="default"></slot>
    </sm-second-button>
  </template>
</template>

<script
  lang="ts"
  setup
>
import { IAdditionalButtonProps } from '@/@types/components/ui/buttons'

import { withDefaults, computed } from "vue";
import { useStore } from 'vuex';

import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';

const store = useStore();

const props = withDefaults(defineProps<IAdditionalButtonProps>(), {
  disabled: false,
})

// Computed

const appTheme = computed((): string => (
  store.getters['config/getAppTheme']
))
</script>