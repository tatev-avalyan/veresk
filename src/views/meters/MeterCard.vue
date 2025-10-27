<template>
  <div
    @click="$emit('open-detailed')"
    class="meter-card"
  >
    <div class="meter-card__block meter-card__block--meters">
      <meter-icon
        class="meter-card__meter-info"
        :resourse="meter.Resource"
        :custom-name="meter.CustomName"
        :name="meter.Name"
        :factory-number="meter.FactoryNumber"
        show-info-block
      ></meter-icon>
      <div class="meter-card__meter-detailed">
        <p
          v-if="meter.TariffNumberInt === 1"
          class="meter-card__meter"
        >
          {{ meter.Values[0].Value }}
        </p>
        <template v-else>
          <p class="meter-card__meter">
            {{ meter.Values[0].Value }} ({{ meter.Tariff1Name || 'Тариф 1' }})
          </p>
          <p class="meter-card__meter">
            {{ meter.Values[0].ValueT2 }} ({{ meter.Tariff2Name || 'Тариф 2' }})
          </p>
          <p
            v-if="meter.TariffNumberInt === 3"
            class="meter-card__meter"
          >
            {{ meter.Values[0].ValueT3 }} ({{ meter.Tariff3Name || 'Тариф 3' }})
          </p>
        </template>
        <p
          class="meter-card__date"
          v-if="meter.Values[0].Period"
        >
          {{ t('as_of_the_date_of') }} {{ meter.Values[0].Period }}
        </p>
      </div>
    </div>
    <div
      @click.stop
      class="meter-card__block meter-card__block--controls"
    >
      <sm-tag :type="currentType">{{ currentStatus }}</sm-tag>
      <sm-second-button
        v-if="showTransmitButton"
        @click="emits('transmit')"
        type="primary"
        class="meter-card__control"
      >{{ t('transmit') }}</sm-second-button>
      <button
        v-else-if="showQuestionButton"
        @click.stop="emits('question')"
        class="meter-card__control meter-card__control--question"
      >
        <sm-icon
          name="QuestionCircle"
          size="24"
        ></sm-icon>
      </button>
    </div>
  </div>
</template>
<i18n src="./messages.json"></i18n>

<script
  lang="ts"
  setup
>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import type { IMeterInfo } from '@/@types/api/meters';
import type { Type as TagType } from '@/@types/tags';
import {
  METER_STATUS_MAP,
  VERIFICATION_STATUS_KEY,
  TRANSFER_STATUS_KEY,
} from '@/@types/api/meters';
import { TAG_COMPONENT_TYPES_MAP } from './types';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';
import MeterIcon from './MeterIcon.vue';
import SmTag from '@/components/ui/SmTag/SmTag.vue';

const { t } = useI18n();

const QUESTION_ACTIVE_STATUSES: (keyof typeof METER_STATUS_MAP)[] = [
  VERIFICATION_STATUS_KEY,
];

const emits = defineEmits(['open-detailed', 'transmit', 'question']);

const props = defineProps<{
  meter: IMeterInfo;
}>();

const currentStatus = computed(() => METER_STATUS_MAP[props.meter.statusCode]);

const showTransmitButton = computed(
  () => props.meter.statusCode === TRANSFER_STATUS_KEY,
);

const showQuestionButton = computed(() =>
  QUESTION_ACTIVE_STATUSES.includes(props.meter.statusCode),
);

const currentType = computed<TagType>(() => {
  const statusCode = props.meter.statusCode;

  if (!statusCode || !(statusCode in TAG_COMPONENT_TYPES_MAP)) return 'neutral';

  return TAG_COMPONENT_TYPES_MAP[statusCode];
});
</script>

<style lang="scss">
// FIXME: Почему стили внутри компонента?
.meter-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background-color: var(--SurfaceVariant);
  transition: background-color 0.3s;

  &:hover {
    opacity: 0.8;
    cursor: pointer;
  }

  & .meter-card__block {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
    padding: 8px;

    &--controls {
      margin-top: auto;
    }
  }

  & .meter-card__meter-detailed {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;

    &>p {
      text-align: end;
    }
  }

  & .meter-card__date {
    color: var(--OnSurfaceAdditional);
  }

  & .meter-card__control {
    &--question {
      padding: 0;
      border: none;
      color: var(--Icon);
      background-color: inherit;
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: var(--IconHover);
      }
    }
  }
}
</style>
