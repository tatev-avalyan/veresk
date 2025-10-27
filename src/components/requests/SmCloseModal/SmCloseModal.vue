<template>
  <sm-modal
    v-model="show"
    title="Закрыть заявку"
    class="close-modal"
    @close="handleCloseModal"
  >
    <template #body>
      <div class="close-modal__body">
        <template v-if="appConfig.styleOfEvaluation === 'star'">
          <ul class="close-modal__rating close-modal__rating--star">
            <li
              v-for="i in [1, 2, 3, 4, 5]"
              :key="`evaluation-${i}`"
              class="close-modal__mark"
              :class="getMarkClassName(i)"
              :aria-label="i"
              @click="form.mark = i"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                class="close-modal__star"
              >
                <!-- TODO: FILL attr = Primary Color -->
                <path
                  d="M21.2002 0.759874L26.5466 11.9988L38.8428 13.632C39.9513 13.7792 40.3952 15.151 39.5845 15.9244L30.5926 24.5036L32.8456 36.7519C33.0488 37.8561 31.8867 38.7039 30.9037 38.1687L20 32.2319L9.09628 38.1687C8.1133 38.7039 6.95133 37.8561 7.15436 36.7519L9.40739 24.5036L0.415495 15.9244C-0.395237 15.1509 0.0486942 13.7791 1.15722 13.632L13.4534 11.9988L18.8 0.759874C19.282 -0.253291 20.7182 -0.253291 21.2002 0.759874Z"
                  fill="#B28864"
                />
              </svg>
            </li>
          </ul>
        </template>
        <template v-if="appConfig.styleOfEvaluation === 'smile'">
          <div class="close-modal__rating close-modal__rating--smile">
            <div
              v-for="(emoji, key) in smiles"
              :key="`evaluation-${key}`"
              class="close-modal__smile"
              :class="getSmileClassName(key)"
              @click="form.mark = key"
            >
              <img
                :src="emoji"
                :alt="key"
              />
            </div>
          </div>
        </template>

        <div class="close-modal__message">
          <sm-textarea-alt
            v-model="form.text"
            auto-height
            show-cancel
            :label="t('comment_label')"
          ></sm-textarea-alt>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="close-modal__footer">
        <sm-button
          type="primary"
          size="big"
          class="close-modal__button"
          @click="handleCloseRequest()"
        >
          Отправить отзыв
        </sm-button>
      </div>
    </template>
  </sm-modal>
</template>

<i18n src="@/components/requests/SmCloseModal/messages.json"></i18n>

<script lang="ts" setup>
import { computed, ref } from "vue";
import { useI18n } from 'vue-i18n';
import { useConfig } from "@/composables/config";

import SmModal from '@/components/ui/SmModal/SmModal.vue';
import SmTextareaAlt from '@/components/ui/form/SmTextareaAlt/SmTextareaAlt.vue';
import SmButton from "@/components/ui/buttons/SmButton/SmButton.vue";

import { ICloseRequestModalForm } from "@/@types/requests";

import '@/components/requests/SmCloseModal/style.scss'

import angryEmoji from '@/assets/images/emoji/angry_sad.svg'
import thinkingEmoji from '@/assets/images/emoji/thinking.svg'
import starsEmoji from '@/assets/images/emoji/stars.svg'

// Declare

type IsShowModal = boolean;

// Global

const { getAppSettings } = useConfig()
const { t } = useI18n()

// Props

const props = withDefaults(
  defineProps<{
    modelValue: IsShowModal;
  }>(),
  {
    modelValue: false,
  },
);

// Emits

const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'closeRequest', data: ICloseRequestModalForm): void;
}>();

// Data

const form = ref<ICloseRequestModalForm>({
  mark: null,
  text: ''
})
const smiles = {
  1: angryEmoji,
  3: thinkingEmoji,
  5: starsEmoji
}

// Computed

const show = computed((): IsShowModal => props.modelValue);
const appConfig = computed(() => getAppSettings())

// Methods

const handleCloseModal = () => {
  emits('update:modelValue', false);
}

const handleCloseRequest = () => {
  emits('closeRequest', {
    text: form.value.text,
    mark: form.value.mark
  });
}

const getMarkClassName = (index: number): string => (
  (form.value.mark && form.value.mark >= index)
    ? 'close-modal__mark--active'
    : ''
)

const getSmileClassName = (key: number): string => (
  (form.value.mark === key)
    ? 'close-modal__smile--active'
    : ''
)

</script>