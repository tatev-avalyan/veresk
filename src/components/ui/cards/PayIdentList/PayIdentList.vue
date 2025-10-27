<template>
  <div class="pay-ident-list">
    <SmList :list="props.list">
      <template #default="{ item }">
        <sm-pay-ident-card
          :item="item"
          @checkCard="handleCheckCard"
        />
      </template>
    </SmList>
  </div>
</template>

<script lang="ts" setup>
import SmList from '@/components/ui/SmList/SmList.vue';
import SmPayIdentCard from '@/components/common/SmPayIdentCard/SmPayIdentCard.vue';

import '@/components/ui/cards/PayIdentList/style.scss';

// [START] Types and interfaces
type Id = string;
type IsChecked = boolean;

type List = IPayIdent[] | [];

interface IPayIdent {
  title: string;
  ident: string;
  cost: number;
  date: string;
  address: string;
  organization: string;
  id: Id;
  isChecked: IsChecked;
}

interface IProps {
  list: List;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'checkList', list: List): void;
}>();
// [END] Emits

// [START] Methods
const handleCheckCard = (card: { value: boolean; ident: string }): void => {
  const list = props.list.map((item) => {
    if (item.ident !== card.ident) return item;
    return {
      ...item,
      isChecked: card.value,
    };
  });
  emits('checkList', list);
};
// [END] Methods
</script>
