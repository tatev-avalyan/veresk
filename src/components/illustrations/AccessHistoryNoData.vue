<template>
  <svg
    width="180"
    height="180"
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_5989_3089)">
      <path
        d="M153.569 30H26.1191C23.3577 30 21.1191 32.2386 21.1191 35V145.734C21.1191 148.495 23.3577 150.734 26.1191 150.734H153.569C156.33 150.734 158.569 148.495 158.569 145.734V35C158.569 32.2386 156.33 30 153.569 30Z"
        :fill="illustrationColors.Brand4"
      />
      <path
        opacity="0.8"
        d="M171.686 40.0786H8C5.23858 40.0786 3 42.3172 3 45.0786V135.655C3 138.416 5.23858 140.655 8 140.655H171.686C174.448 140.655 176.686 138.416 176.686 135.655V45.0786C176.686 42.3172 174.448 40.0786 171.686 40.0786Z"
        :fill="illustrationColors.Brand3"
      />
      <path
        d="M55.784 80.8778H81.1403C81.1403 94.7879 69.694 106.234 55.784 106.234C41.874 106.234 30.4277 94.7878 30.4277 80.8778C30.4277 66.9678 41.874 55.5215 55.784 55.5215V80.8778Z"
        :fill="illustrationColors.Brand2"
      />
      <path
        d="M63.5605 74.1886V48.8323C70.2828 48.8323 76.7367 51.5056 81.4901 56.259C86.2435 61.0124 88.9169 67.4663 88.9169 74.1886H63.5605Z"
        :fill="illustrationColors.Brand2"
      />
      <path
        d="M106.903 91.4262H95.584V131.395H106.903V91.4262Z"
        :fill="illustrationColors.Brand2"
      />
      <path
        d="M125.942 74.1886H114.623V131.396H125.942V74.1886Z"
        :fill="illustrationColors.Brand2"
      />
      <path
        d="M144.981 109.436H133.662V131.396H144.981V109.436Z"
        :fill="illustrationColors.Brand2"
      />
    </g>
  </svg>
</template>

<script lang="ts" setup>
import { useThemeColors } from '@/composables/useThemeColors';

const illustrationColors = useThemeColors();
</script>
