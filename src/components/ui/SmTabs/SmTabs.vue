<template>
  <div
    class="tabs"
    :class="tabsClassList"
  >
    <ul class="tabs__list">
      <li
        v-for="(item, i) in props.list"
        :key="`tab-item-${i}`"
        class="tabs__item"
        :class="itemClassList[i]"
        role="tab"
        :aria-controls="ariaControls"
        :aria-selected="isAriaSelected(item.id)"
        :tabIndex="props.tabIndexStart + i"
        @click="handleClick(item)"
        @keypress.space="handleClick(item)"
      >
        <div class="tabs__item-content">
          {{ item.title }}
        </div>
      </li>
    </ul>

    <div
      class="tabs__content"
      role="tabpanel"
      :id="ariaControls"
    >
      <slot
        name="default"
        :id="props.modelValue"
      ></slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ITabsProps, ITab, TabId } from '@/@types/components/ui/tabs'

import {
  withDefaults,
  defineProps,
  computed,
  defineEmits,
  onMounted,
  onBeforeUnmount,
  getCurrentInstance,
  ref,
} from 'vue';

import '@/components/ui/SmTabs/style.scss';

// [START] Props
const props = withDefaults(defineProps<ITabsProps>(), {
  useHash: false,
  ariaControls: null,
  tabIndexStart: 0, // Это для аттрибута tab
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: TabId): void;
}>();
// [END] Emits

// Data

const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);

// [START] Computed
const isAriaSelected = (itemId: TabId): boolean => itemId === props.modelValue;

const tabsClassList = computed((): string => {
  let classList = '';

  // TODO:

  return classList;
});

const isSelected = (itemId: TabId): boolean => itemId === props.modelValue;

const itemClassList = computed(() => {
  return props.list.map((item) => {
    return {
      'tabs__item--disabled': item.disabled,
      'tabs__item--active': isSelected(item.id),
    };
  });
});

const ariaControls = computed((): TabId => {
  if (props.ariaControls) {
    return props.ariaControls;
  }

  return `tabpanel-${uid.value}`;
});
// [END] Computed

// [START] Lifecycle Hooks
onMounted(() => {
  handleHashChange();

  window.addEventListener('hashchange', handleHashChange);
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', handleHashChange);
});
// [END] Lifecycle Hooks

// [START] Methods
const findSelectedItemById = (id: string) =>
  props.list.find((item: ITab): boolean => item.id === id);

const handleHashChangeForId = (id: string) => {
  const selectedItem = findSelectedItemById(id);

  if (selectedItem) {
    emits('update:modelValue', selectedItem.id);
  }
};

const handleHashChange = () => {
  const hash = window.location.hash;
  if (hash) {
    handleHashChangeForId(hash.split('#')[1]);
  }
};

const handleClick = (item: ITab): void => {
  if (item.disabled) return;

  const newHash = `#${item.id}`;
  history.pushState
    ? history.pushState(null, '', newHash)
    : (location.hash = newHash);

  emits('update:modelValue', item.id);
};
// [END] Methods
</script>
