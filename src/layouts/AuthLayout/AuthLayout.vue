<template>
  <div class="layout layout--auth">
    <div class="auth-layout__background">
      <svg
        id="Layer_2"
        data-name="Layer 2"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 1920 937"
      >
        <defs>
          <clipPath id="clippath">
            <rect
              class="cls-2"
              width="1920"
              height="937"
            />
          </clipPath>
        </defs>
        <g
          id="Web_background"
          data-name="Web background"
        >
          <g id="BG">
            <g class="cls-5">
              <rect
                class="cls-1"
                width="1920"
                height="937"
              />
              <g>
                <path
                  class="cls-3"
                  d="m1741.2618,571.8561s62.3019,78.025,11.0887,196.4284c-42.898,99.1787-3.1682,188.5079-3.1682,188.5079"
                />
                <path
                  class="cls-3"
                  d="m1723.1003,653.8784c2.093,32.1297-3.6449,73.0319-26.7692,122.323-37.7026,80.366,1.9843,176.6067,1.9843,176.6067"
                />
                <path
                  class="cls-3"
                  d="m1691.3703,567.8452s16.263,17.0398,25.648,50.1906"
                />
                <path
                  class="cls-3"
                  d="m1804.6957,762.8641c-1.488,4.3028-3.1166,8.6152-4.896,12.9279-38.2213,92.6381,5.1826,181.0004,5.1826,181.0004"
                />
                <path
                  class="cls-3"
                  d="m1818.7331,672.2634c.2006,17.3062-1.0632,36.3613-4.87,56.1871"
                />
                <path
                  class="cls-3"
                  d="m1806.2779,589.4924s4.1782,12.1566,7.6986,32.084"
                />
                <path
                  class="cls-3"
                  d="m1645.874,956.7923s-91.4219-78.0519-51.1177-203.5151c21.2145,23.5135,45.9171,63.1676,45.9171,63.1676,0,0,33.8035-87.9944,39.4004-122.2128,3.591-21.9546,0-55.9059,0-55.9059"
                />
              </g>
              <g>
                <path
                  class="cls-4"
                  d="m-12.3117,397.947s85.4766,15.6509,191.4357-10.579c86.2784-21.358,146.5245-19.1267,183.77,16.7863"
                />
                <path
                  class="cls-4"
                  d="m-12.3117,356.3408s94.9934,21.0005,192.1795-11.1567c101.154-33.4701,168.8379,9.6691,179.9946,19.3383"
                />
                <path
                  class="cls-4"
                  d="m-23.9276,319.1519s221.1944,50.4648,245.9357-93.4846c24.9213-144.9965-148.6214-159.043-155.1947-45.6021-4.3227,74.6001,112.6019,87.2886,111.2426,21.587-.6644-32.1137-19.886-35.0603-29.4269-34.9751-9.5409.0853-24.8186,8.5581-26.3061,39.0531"
                />
                <path
                  class="cls-4"
                  d="m250.3412,418.4662s119.5242-22.7506,115.5655,88.3303c-3.0126,84.5319-124.4048,78.8128-124.4099,6.6726-.0046-65.3633,86.5103-63.4409,87.6056-16.105.7771,33.5808-26.8678,27.8346-26.8678,27.8346"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>

    <sm-auth-header :mode="headerMode"></sm-auth-header>
    <slot></slot>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import SmAuthHeader from '@/components/layout/SmAuthHeader/SmAuthHeader.vue';

import '@/layouts/AuthLayout/style.scss'

const { meta } = useRoute();

const headerMode = computed((): string => (
  meta.layoutMode as string
))
</script>
