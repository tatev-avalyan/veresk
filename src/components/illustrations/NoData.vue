<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="174"
    height="121"
    viewBox="0 0 174 121"
    fill="none"
  >
    <g clip-path="url(#clip0_2150_29319)">
      <path
        d="M150.568 0H23.1184C20.357 0 18.1184 2.23858 18.1184 5V115.734C18.1184 118.495 20.357 120.734 23.1184 120.734H150.568C153.33 120.734 155.568 118.495 155.568 115.734V5C155.568 2.23858 153.33 0 150.568 0Z"
        :fill="illustrationColors.Brand4"
      />
      <path
        opacity="0.8"
        d="M168.686 10.0786H5C2.23858 10.0786 0 12.3172 0 15.0786V105.655C0 108.416 2.23858 110.655 5 110.655H168.686C171.448 110.655 173.686 108.416 173.686 105.655V15.0786C173.686 12.3172 171.448 10.0786 168.686 10.0786Z"
        :fill="illustrationColors.Brand2"
      />
      <path
        d="M52.785 50.8778H78.1413C78.1413 64.7879 66.695 76.2341 52.785 76.2341C38.875 76.2341 27.4287 64.7878 27.4287 50.8778C27.4287 36.9678 38.875 25.5215 52.785 25.5215V50.8778Z"
        :fill="illustrationColors.Brand1"
      />
      <path
        d="M60.5612 44.1886V18.8323C67.2835 18.8323 73.7374 21.5056 78.4908 26.259C83.2442 31.0124 85.9175 37.4663 85.9175 44.1886H60.5612Z"
        :fill="illustrationColors.Brand1"
      />
      <path
        d="M103.903 61.4262H92.5836V101.395H103.903V61.4262Z"
        :fill="illustrationColors.Brand1"
      />
      <path
        d="M122.941 44.1886H111.622V101.396H122.941V44.1886Z"
        :fill="illustrationColors.Brand1"
      />
      <path
        d="M141.98 79.4357H130.661V101.395H141.98V79.4357Z"
        :fill="illustrationColors.Brand1"
      />
    </g>
    <defs>
      <clipPath id="clip0_2150_29319">
        <rect width="173.686" height="120.734" fill="white" />
      </clipPath>
    </defs>
  </svg>
</template>

<script lang="ts" setup>
import { useThemeColors } from '@/composables/useThemeColors';

const illustrationColors = useThemeColors();
</script>
