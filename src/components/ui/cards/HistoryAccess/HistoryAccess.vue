<template>
  <div class="history-access-card">
    <SmList :list="props.list">
      <template #default="{ item }">
        <div class="history-access-card__item">
          <div class="history-access-card__icon">
            <sm-icon :name="item.type" />
          </div>

          <div class="history-access-card__content">
            <p class="history-access-card__title">{{ item.title }}</p>
            <p class="history-access-card__date">{{ item.date }}</p>
            <p
              v-if="item.item"
              class="history-access-card__entrance-item"
            >
              {{ item.item }}
            </p>
          </div>
        </div>
      </template>
    </SmList>
  </div>
</template>

<script lang="ts" setup>
import SmList from '@/components/ui/SmList/SmList.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/cards/HistoryAccess/style.scss';

// [START] Types and interfaces
interface IHistoryAccess {
  title: string;
  date: string;
  item?: string;
  type: string;
}

type List = IHistoryAccess[] | [];

interface IProps {
  list: List;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props
</script>
