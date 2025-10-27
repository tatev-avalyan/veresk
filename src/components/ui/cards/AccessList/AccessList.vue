<template>
  <div class="access-list">
    <SmList :list="props.list">
      <template #default="{ item }">
        <div class="access-list__item">
          <div class="access-list__content">
            <p class="access-list__title">{{ item.title }}</p>
            <p
              class="access-list__entrance"
              :class="entranceClass(item.open)"
            >
              {{ entranceText(item) }}
            </p>
          </div>

          <SmButton
            class="access-list__state"
            :type="buttonType(item.open)"
            :class="buttonClass(item.open)"
            size="small"
          >
            <sm-icon :name="buttonIcon(item.open)" />
          </SmButton>
        </div>
      </template>
    </SmList>
  </div>
</template>

<script lang="ts" setup>
import SmList from '@/components/ui/SmList/SmList.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import '@/components/ui/cards/AccessList/style.scss';

// [START] Types and interfaces
interface IListItem {
  title: string;
  entrance: string;
  open: boolean;
}

type List = IListItem[] | [];

interface IProps {
  list: List;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Methods
const entranceClass = (open: boolean) => () => ({
  'access-list__entrance--open': open,
  'access-list__entrance--close': !open,
});

const entranceText = (item: IListItem) => item.open ? 'Открыто' : item.entrance;

const buttonType = (open: boolean) => open ? 'success' : 'secondary';

const buttonClass = (open: boolean) => () => ({
  'access-list__state--open': open,
  'access-list__state--close': !open,
});

const buttonIcon = (open: boolean) => open ? 'Unlock' : 'Lock';
// [END] Methods
</script>
