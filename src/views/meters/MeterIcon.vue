<template>
  <div class="meter-icon">
    <sm-icon
      :name="currentIcon"
      size="24"
    ></sm-icon>
    <div
      v-if="showInfoBlock"
      class="meter-icon__info-block"
    >
      <p class="meter-icon__title">{{ currentTitle }}</p>
      <p
        v-if="factoryNumber"
        class="meter-icon__number"
      >
        № {{ factoryNumber }}
      </p>
    </div>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { computed } from 'vue';

import { RESOURSE_ICONS_MAP } from './types';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

const props = withDefaults(
  defineProps<{
    showInfoBlock?: boolean;
    resourse: string;
    name?: string | null;
    customName?: string | null;
    factoryNumber?: string;
  }>(),
  { showInfoBlock: false, name: '', customName: '', factoryNumber: '' },
);

const currentIcon = computed<
  (typeof RESOURSE_ICONS_MAP)[keyof typeof RESOURSE_ICONS_MAP] | string
>(() => {
  if (props.resourse in RESOURSE_ICONS_MAP) {
    return RESOURSE_ICONS_MAP[
      props.resourse as keyof typeof RESOURSE_ICONS_MAP
    ];
  }

  return '';
});

const currentTitle = computed<string>(
  () => props.customName || props.name || props.resourse,
);
</script>

<style lang="scss">
// FIXME: Снова стили внутри компонента!
.meter-icon {
  display: flex;
  align-items: flex-start;
  gap: 8px;

  & p {
    @include text-main;
    color: var(--OnSurfaceBody);
  }

  & h2 {
    @include text-h0;
    color: var(--OnSurfaceTitle);
  }

  & h3 {
    @include text-h1;
    color: var(--Title);
  }

  & .meter-icon__info-block {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  & .meter-icon__number {
    color: var(--OnSurfaceAdditional);
  }
}
</style>
