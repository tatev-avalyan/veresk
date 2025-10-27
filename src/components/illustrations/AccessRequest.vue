<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="174"
    height="153"
    viewBox="0 0 174 153"
    fill="none"
  >
    <path
      d="M105.353 0.140928L2.96527 27.5757C0.831401 28.1475 -0.434929 30.3409 0.136839 32.4747L31.2598 148.627C31.8316 150.761 34.0249 152.027 36.1588 151.456L138.547 124.021C140.681 123.449 141.947 121.256 141.375 119.122L110.252 2.96936C109.681 0.835491 107.487 -0.430839 105.353 0.140928Z"
      :fill="illustrationColors.Brand4"
    />
    <path
      d="M68.38 120.47L53.47 80.36L173.99 30.2L69.98 120.88C69.45 121.34 68.63 121.13 68.39 120.48L68.38 120.47Z"
      :fill="illustrationColors.Brand3"
    />
    <path
      opacity="0.8"
      d="M53.47 80.36L173.99 30.2L18.6 53.27C17.71 53.4 17.43 54.55 18.16 55.07L53.47 80.35V80.36Z"
      :fill="illustrationColors.Brand2"
    />
    <path
      opacity="0.8"
      d="M173.99 30.2L117.88 125.45C117.28 126.47 115.92 126.75 114.97 126.04L70.51 93.26L173.99 30.2Z"
      :fill="illustrationColors.Brand2"
    />
  </svg>
</template>

<script lang="ts" setup>
import { useThemeColors } from '@/composables/useThemeColors';

const illustrationColors = useThemeColors();
</script>
