<template>
  <Teleport to="body">
    <Transition
      name="modal"
      tag="div"
    >
      <div
        v-show="value"
        class="modal"
      >
        <div
          class="modal__backdrop"
          @click="onClickBackdrop()"
        ></div>
        <div
          class="modal__wrapper"
          :key="`modal`"
        >
          <div class="modal__header">
            <slot name="header">
              <p
                class="modal__title"
                v-html="title"
              ></p>

              <!-- TODO: i18n -->
              <sm-icon-button
                v-if="props.showClose"
                iconName="Cross"
                title="Закрыть"
                @click="onClose()"
              />
            </slot>
          </div>
          <div class="modal__body">
            <slot name="body"></slot>
          </div>
          <slot name="footer"></slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import SmIconButton from '@/components/ui/buttons/SmIconButton/SmIconButton.vue';

import { IModalProps } from '@/@types/components/ui/modal';

import '@/components/ui/SmModal/style.scss';

const props = withDefaults(defineProps<IModalProps>(),
  {
    modelValue: false,
    title: '',
    showClose: true,
    allowCloseByBackdrop: true,
  },
);

const emits = defineEmits(['update:model-value', 'close']);

const value = computed({
  get: () => props.modelValue,
  set: (v) => {
    emits('update:model-value', v);
    emits('close');
  },
});

function onClose() {
  value.value = false;
}

function onClickBackdrop() {
  if (!props.allowCloseByBackdrop) return;
  onClose();
}
</script>
