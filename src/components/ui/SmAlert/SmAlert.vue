<template>
  <div
    role="alert"
    class="alert"
    :class="classList"
  >
    <h4 class="alert__header">
      <slot name="header">
        <sm-icon
          v-if="props.showIcon"
          :name="iconName"
          class="alert__icon"
        />

        {{ props.title }}
      </slot>
    </h4>

    <p class="alert__body">
      <slot name="default">
        {{ props.text }}
      </slot>
    </p>

    <div class="alert__footer">
      <slot name="footer">
        <template v-if="props.footerButtonText">
          <SmTextButton
            :type="props.type"
            @click="handleClickFooterButton"
          >
            {{ props.footerButtonText }}
          </SmTextButton>
        </template>
      </slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';

import { IAlertProps } from '@/@types/components/ui/alerts';

import '@/components/ui/SmAlert/style.scss';

// [START] Props
const props = withDefaults(defineProps<IAlertProps>(), {
  title: '',
  text: '',
  type: 'success',
  showIcon: true,
  footerButtonText: '',
});
// [END] Props

// [START] Emits
const emits = defineEmits(['footer-click']);
// [END] Emits

// [START] Computed properties
const classListMap = {
  success: 'alert--success',
  error: 'alert--error',
  warning: 'alert--warning',
  info: 'alert--info',
};

const classList = computed((): string => {
  return classListMap[props.type] || '';
});

const iconNameMap = {
  success: 'CheckCircle',
  error: 'AlertCircle',
  warning: 'AlertTriangle',
  info: 'AlertCircle',
};

const iconName = computed((): string => {
  return iconNameMap[props.type] || 'AlertCircle';
});
// [END] Computed properties

// [START] Methods
const handleClickFooterButton = (): void => {
  emits('footer-click');
};
// [END] Methods
</script>
