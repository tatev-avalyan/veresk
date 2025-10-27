<template>
  <section class="requests-warning">
    <h2 class="requests-warning__title">
      {{ props.title }}
    </h2>
    <p
      class="requests-warning__description"
      v-html="props.description"
    ></p>

    <div class="requests-warning__img">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="174"
        height="171"
        viewBox="0 0 174 171"
        fill="none"
      >
        <rect
          x="-0.886475"
          y="29.5004"
          width="114"
          height="128.25"
          rx="4"
          transform="rotate(-15 -0.886475 29.5004)"
          fill="#60554A"
        />
        <g filter="url(#filter0_b_2333_10654)">
          <path
            d="M68.3919 121.365L53.481 81.2537L173.998 31.0909L69.9864 121.77C69.4594 122.23 68.6355 122.02 68.3919 121.365Z"
            fill="#3A342E"
          />
        </g>
        <g filter="url(#filter1_b_2333_10654)">
          <path
            d="M53.4827 81.2538L174 31.0909L18.6072 54.1673C17.718 54.2993 17.441 55.4462 18.1719 55.9695L53.4827 81.2538Z"
            fill="#A58766"
            fill-opacity="0.8"
          />
        </g>
        <g filter="url(#filter2_b_2333_10654)">
          <path
            d="M174 31.0909L117.89 126.34C117.289 127.361 115.935 127.638 114.98 126.934L70.52 94.1547L174 31.0909Z"
            fill="#A58766"
            fill-opacity="0.8"
          />
        </g>
        <defs>
          <filter
            id="filter0_b_2333_10654"
            x="45.481"
            y="23.0909"
            width="136.517"
            height="106.926"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood
              flood-opacity="0"
              result="BackgroundImageFix"
            />
            <feGaussianBlur
              in="BackgroundImageFix"
              stdDeviation="4"
            />
            <feComposite
              in2="SourceAlpha"
              operator="in"
              result="effect1_backgroundBlur_2333_10654"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_backgroundBlur_2333_10654"
              result="shape"
            />
          </filter>
          <filter
            id="filter1_b_2333_10654"
            x="9.75317"
            y="23.0909"
            width="172.247"
            height="66.1628"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood
              flood-opacity="0"
              result="BackgroundImageFix"
            />
            <feGaussianBlur
              in="BackgroundImageFix"
              stdDeviation="4"
            />
            <feComposite
              in2="SourceAlpha"
              operator="in"
              result="effect1_backgroundBlur_2333_10654"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_backgroundBlur_2333_10654"
              result="shape"
            />
          </filter>
          <filter
            id="filter2_b_2333_10654"
            x="62.52"
            y="23.0909"
            width="119.48"
            height="112.234"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood
              flood-opacity="0"
              result="BackgroundImageFix"
            />
            <feGaussianBlur
              in="BackgroundImageFix"
              stdDeviation="4"
            />
            <feComposite
              in2="SourceAlpha"
              operator="in"
              result="effect1_backgroundBlur_2333_10654"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_backgroundBlur_2333_10654"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    </div>

    <!-- TODO: Действие на кнопку должно перенаправлять на страницу создания заявки -->
    <sm-button
      type="primary"
      class="requests-warning__button"
    >{{ t('buttons.create_request') }}</sm-button>
  </section>
</template>

<i18n src="@/components/requests/SmWarning/messages.json"></i18n>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';

import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import '@/components/requests/SmWarning/style.scss';

const { t } = useI18n()

const props = defineProps<{
  title: string
  description: string
}>()
</script>