<template>
  <div
    class="user-card"
    :class="classList"
    @click="handleCheckItem"
  >
    <div class="user-card__title">
      <p>{{ userName }}</p>
    </div>

    <div class="user-card__text">
      <p>{{ userPhone }}</p>
    </div>

    <the-radiobutton
      :data-value="props.item.ID"
      :model-value="props.item.isChecked"
      size="big"
      class="user-card__check"
    />
  </div>
</template>
<script lang="ts" setup>

import { computed } from 'vue';
import { formatPhone } from '@/utils/formatPhone';

import TheRadiobutton from '@/components/ui/form/TheRadiobutton/TheRadiobutton.vue';

import '@/components/common/SmUserCard/style.scss';

// [START] Types and interfaces
type Id = string;
type IsChecked = boolean;

interface IUser {
  ID: Id;
  Phone: string;
  Name: string;
  isChecked: IsChecked;
}

interface IProps {
  item: IUser;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'checkCard', value: { value: IsChecked; id: any }): void;
}>();
// [END] Emits

// [START] Computed properties
const classList = computed((): string => {
  return [props.item.isChecked && 'user-card--checked']
    .filter(Boolean)
    .join(' ');
});

// FIXME: Где перевод?
const userName = computed((): string => {
  return props.item.Name ? props.item.Name : 'Имя не задано';
});

const userPhone = computed((): string => {
  return props.item.Phone ? formatPhone(props.item.Phone) : '';
});
// [END] Computed properties

// [START] Methods
const handleCheckItem = (): void => {
  emits('checkCard', {
    value: !props.item.isChecked,
    id: props.item.ID,
  });
};
// [END] Methods
</script>
