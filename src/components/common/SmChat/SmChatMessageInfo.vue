<template>
  <div class="message__info">
    <time
      class="message__time"
      :title="props.date"
    >
      {{ formattedDate }}
    </time>

    <SmIcon
      :name="props.icon"
      class="message__read-indicator"
      :class="readIndicatorClass"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import dayjs from 'dayjs';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

// [START] Types and interfaces
type DateType = string;
type IconType = string;
type ReadedFlagType = boolean;
// [END] Types and interfaces

// [START] Props
const props = withDefaults(
  defineProps<{
    date: DateType;
    icon?: IconType;
    isReaded?: ReadedFlagType;
  }>(),
  {
    icon: 'Check',
    isReaded: false,
  },
);
// [END] Props

// [START] Computed
const formattedDate = computed((): string =>
  dayjs(props.date, 'DD.MM.YYYY HH:mm:ss').format('HH:mm'),
);

const readIndicatorClass = computed(() => ({
  'message__read-indicator--readed': props.isReaded,
}));
// [END] Computed
</script>
