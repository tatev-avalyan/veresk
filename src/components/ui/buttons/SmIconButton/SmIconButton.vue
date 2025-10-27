<template>
  <button
    :type="$props.nativeType"
    :title="$props.title"
    class="sm-icon-button"
    :disabled="$props.disabled"
    @click="onClick()"
  >
    <SmIcon :name="$props.iconName" />
  </button>
</template>

<script lang="ts" setup>
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import { IIconButtonProps } from '@/@types/components/ui/buttons';

import '@/components/ui/buttons/SmIconButton/style.scss';

const $props = withDefaults(defineProps<IIconButtonProps>(), {
  nativeType: 'button',
  disabled: false
})

const $emits = defineEmits<{
  (e: 'click'): void
}>()

const onClick = () => {
  $emits('click')
}
</script>