<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="136"
    height="69"
    viewBox="0 0 136 69"
    fill="none"
  >
    <g clip-path="url(#clip0_2148_19737)">
      <path
        d="M2.86 68.43C2.09 69.52 0.5 68.94 0.47 67.58L0 46.26V11.55C0 5.34 5.11 0.26 11.35 0.26L123.9 0C130.15 0 135.25 5.08 135.25 11.29V46.26C135.25 52.47 130.15 57.54 123.9 57.54L11.35 57.8C10.57 57.8 5.8 64.33 2.87 68.43H2.86Z"
        :fill="illustrationColors.Brand2"
      />
      <path
        d="M119.37 19.32H16.67C15.0849 19.32 13.8 20.605 13.8 22.19C13.8 23.7751 15.0849 25.06 16.67 25.06H119.37C120.955 25.06 122.24 23.7751 122.24 22.19C122.24 20.605 120.955 19.32 119.37 19.32Z"
        :fill="illustrationColors.Brand1"
      />
      <path
        d="M70.89 32.08H16.67C15.0849 32.08 13.8 33.365 13.8 34.95C13.8 36.5351 15.0849 37.82 16.67 37.82H70.89C72.4751 37.82 73.76 36.5351 73.76 34.95C73.76 33.365 72.4751 32.08 70.89 32.08Z"
        :fill="illustrationColors.Brand1"
      />
      <path
        d="M119.37 32.08H82.37C80.7849 32.08 79.5 33.365 79.5 34.95C79.5 36.5351 80.7849 37.82 82.37 37.82H119.37C120.955 37.82 122.24 36.5351 122.24 34.95C122.24 33.365 120.955 32.08 119.37 32.08Z"
      :fill="illustrationColors.Brand1"
    />
  </g>
  <defs>
    <clipPath id="clip0_2148_19737">
      <rect
        width="135.24"
        height="69"
        fill="white"
      />
    </clipPath>
  </defs>
</svg></template>

<script lang="ts" setup>
import { useThemeColors } from '@/composables/useThemeColors';

const illustrationColors = useThemeColors();
</script>
