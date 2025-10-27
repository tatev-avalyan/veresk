<template>
  <h1 class="demo-h1">Demo component</h1>
  <h2 class="demo-h1">{{ props.subtitle }}</h2>
</template>

<script lang="ts" setup>
import '@/components/common/VDemo/style.scss'

interface IProps {
  subtitle: string
}

const props = withDefaults(defineProps<IProps>(), {
  subtitle: ''
})
</script>