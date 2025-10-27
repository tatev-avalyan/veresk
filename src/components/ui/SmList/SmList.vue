<template>
  <div class="list">
    <div
      v-if="props.showHeader && props.header"
      class="list__header"
    >
      <slot
        name="header"
        :header="props.header"
      >
        <h3 class="list__title">{{ props.header.title }}</h3>
        <p class="list__subtitle">{{ props.header.subtitle }}</p>
      </slot>
    </div>

    <ul class="list__items">
      <li
        v-for="(item, i) in props.list"
        :key="`list-item-${i}`"
        class="list__item"
      >
        <slot
          :item="item"
          :index="i"
        >
          <template v-if="typeof item === 'object'">
            <p class="list__item-title">{{ item.title }}</p>
            <p class="list__item-subtitle">{{ item.subtitle }}</p>
          </template>
          <template v-else>
            {{ item }}
          </template>
        </slot>
      </li>
    </ul>

    <div
      v-if="props.showFooter"
      class="list__footer"
    >
      <slot name="footer">
        <SmTextButton
          type="primary"
          @click="handleClick"
        >
          <sm-icon
            name="Plus"
            size="16"
          />
          Добавить новый
        </SmTextButton>
      </slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';

import { IListProps } from '@/@types/components/ui/lists';

import '@/components/ui/SmList/style.scss';

// [SATRT] Props
const props = withDefaults(defineProps<IListProps>(), {
  showHeader: false,
  showFooter: false,
});

// [END] Props

// [SATRT] Emits
const emits = defineEmits<{
  (e: 'click'): void;
}>();
// [END] Emits

// [START] Methods
const handleClick = () => emits('click');
// [END] Methods
</script>
