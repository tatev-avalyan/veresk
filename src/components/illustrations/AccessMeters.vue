<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="135"
    height="128"
    viewBox="0 0 135 128"
    fill="none"
  >
    <path
      d="M121.57 0H12.8C5.73076 0 0 5.73076 0 12.8V115.17C0 122.239 5.73076 127.97 12.8 127.97H121.57C128.639 127.97 134.37 122.239 134.37 115.17V12.8C134.37 5.73076 128.639 0 121.57 0Z"
      :fill="illustrationColors.Brand4"
    />
    <path
      d="M118.37 25.59V75.57C118.37 77.5 117.8 79.37 116.5 80.79C111.6 86.15 96.67 99.17 67.18 99.17C37.69 99.17 22.76 86.15 17.86 80.79C16.56 79.37 15.99 77.49 15.99 75.57V25.59C15.99 20.29 20.29 15.99 25.59 15.99H108.77C114.07 15.99 118.37 20.29 118.37 25.59Z"
      :fill="illustrationColors.Brand1"
    />
    <path
      d="M102.37 35.19H31.99C30.2227 35.19 28.79 36.6227 28.79 38.39V54.38C28.79 56.1473 30.2227 57.58 31.99 57.58H102.37C104.137 57.58 105.57 56.1473 105.57 54.38V38.39C105.57 36.6227 104.137 35.19 102.37 35.19Z"
      :fill="illustrationColors.Brand4"
    />
  </svg>
</template>

<script lang="ts" setup>
import { useThemeColors } from '@/composables/useThemeColors';

const illustrationColors = useThemeColors();
</script>
