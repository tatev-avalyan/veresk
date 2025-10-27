<!-- TODO: Разрабоать сначала радиокнопки -->
<template>
  <div class="manage-access-card">
    <SmList :list="props.list">
      <template #default="{ item }">
        <div
          class="manage-access-card__item"
          :class="transperentClass(item.transperent)"
        >
          <div class="manage-access-card__icon">
            <sm-icon :name="item.type" />
          </div>

          <div class="manage-access-card__content">
            <p class="manage-access-card__title">{{ item.title }}</p>
            <p
              v-if="item.subtitle"
              class="manage-access-card__subtitle"
            >
              {{ item.subtitle }}
            </p>
          </div>

          <SmButton
            class="manage-access-card__share"
            size="small"
          >
            <sm-icon name="Share" />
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

import '@/components/ui/cards/DelegatingAccess/style.scss';

// [START] Types and interfaces
interface IManageAccess {
  transperent: boolean; // isTransperent?
  type: string; // ?
  title: string;
  subtitle: string;
}

type List = IManageAccess[] | [];

interface IProps {
  list: List;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Methods
const transperentClass = (transperent: boolean) => ({
  'manage-access-card__item--transperent': transperent,
});
// [END] Methods
</script>
