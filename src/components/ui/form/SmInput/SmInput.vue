<template>
  <div
    class="input"
    :class="classList"
    ref="root"
    v-on-click-outside="handleClickOutside"
  >
    <div class="input__wrapper">
      <!-- Поле ввода -->
      <input
        ref="input"
        :type="nativeType"
        :value="inputValue"
        :name="name"
        :required="props.required"
        :autocomplete="props.autocomplete"
        :readonly="props.readonly"
        :step="props.step"
        :min="props.min"
        :max="props.max"
        :placeholder="props.placeholder"
        :tabIndex="props.tabIndex"
        :disabled="props.disabled"
        class="input__control"
        v-maska:[vMaskaOptions]
        @input="handleInput($event as InputEvent)"
        @keydown.down="handleFocusSearchResults"
        @keyup.enter="handleSearch"
      />

      <!-- Лейбл -->
      <label
        v-if="props.label"
        :for="id"
        class="input__label"
        v-html="props.label"
        @click="handleFocus"
      ></label>

      <!-- Иконка отмены -->
      <div
        v-if="shouldShowCancelIcon"
        class="input__icon-wrap"
      >
        <sm-icon
          name="Cross"
          size="12"
          class="input__icon"
          @click="handleCancel"
        />
      </div>

      <div
        v-if="props.search"
        class="input__icon-wrap"
      >
        <sm-icon
          name="Loop"
          size="18"
          class="input__icon"
          @click="handleSearch"
        />
      </div>

      <!-- Иконка пароля -->
      <div
        v-if="props.type === 'password'"
        class="input__icon-wrap"
      >
        <sm-icon
          :name="passwordIconName"
          class="input__icon input__icon--pasword"
          :class="passwordIconClassList"
          @click="handleTogglePassword"
        />
      </div>

      <!-- Результаты поиска -->
      <div
        v-show="shouldShowSearchIcon"
        role="menu"
        class="input__search-results"
      >
        <ul
          class="search-results"
          ref="searchResultsElement"
          tabindex="0"
        >
          <li
            v-for="(item, i) in props.searchResults"
            :key="`search-result-item-${i}`"
            role="menuitem"
            :tabindex="0"
            class="search-results__item"
          >
            <slot
              name="searchItem"
              :item="item"
            >
              <p class="search-results__title">{{ item.title }}</p>
              <p class="search-results__subtitle">{{ item.subtitle }}</p>
            </slot>
          </li>
        </ul>
      </div>
    </div>

    <!-- Подсказки и сообщения об ошибке -->
    <p
      v-if="shouldShowHint"
      class="input__hint"
    >
      {{ props.hint }}
    </p>
    <p
      v-if="props.error"
      class="input__error"
    >{{ props.error }}</p>
  </div>
</template>

<script
  lang="ts"
  setup
>
import { vMaska, MaskOptions, Mask } from 'maska';
import { IInputProps } from '@/@types/components/ui/forms'

import {
  withDefaults,
  defineProps,
  computed,
  getCurrentInstance,
  ref,
  defineEmits,
} from 'vue';
import { vOnClickOutside } from '@vueuse/components';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/form/SmInput/style.scss';

// [START] Props
const props = withDefaults(defineProps<IInputProps>(), {
  modelValue: '',
  type: 'text',
  required: false,
  autocomplete: 'off',
  readonly: false,
  showCancel: false,
  tabIndex: 0,
  mega: false, // Вариант с большими цифрами
  search: false, // не понятно что это булев тип
  searchResults: () => [],
  showResultsByInput: false,
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'search', value: string): void;
}>();
// [END] Emits

// [START] Variables
const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);
const root = ref<HTMLElement | null>(null);
const input = ref<HTMLElement | null>(null);
const showSearchResults = ref<boolean>(false);
const searchResultsElement = ref<HTMLElement | null>(null);
const passwordInputType = ref<string>('password');

// [START] Computed
const vMaskaOptions = computed((): MaskOptions => {
  if (props.type === 'phone') {
    return {
      mask: '+7 ### ###-##-##'
    }
  }

  return props.maskOptions
});

const mask = computed(() => (
  new Mask(vMaskaOptions.value)
))

const inputValue = computed((): string | number => {
  if (!props.maskOptions && props.type !== 'phone') return props.modelValue;

  return (String(props.modelValue) !== '')
    ? mask.value.masked(String(props.modelValue))
    : String(props.modelValue)
});

const classList = computed(() => {
  return [
    props.modelValue && 'input--contented',
    props.error?.length && 'input--error',
    props.mega && 'input--mega',
    showSearchResults.value && 'input--results',
  ]
    .filter(Boolean)
    .join(' ');
});

const shouldShowCancelIcon = computed(
  () => (props.showCancel || props.search) && props.modelValue,
);
const shouldShowSearchIcon = computed(
  () => showSearchResults.value && props.searchResults,
);
const shouldShowHint = computed(() => props.hint && !props.error);
const id = computed(() => props.id || `input-${uid.value}`);
const name = computed(() => props.name || `input-${uid.value}`);
const nativeType = computed(() => {
  switch (props.type) {
    case 'phone':
      return 'text';
    case 'password':
      return passwordInputType.value;
    default:
      return props.type;
  }
});
const passwordIconName = computed(() => {
  return passwordInputType.value === 'password' ? 'eye' : 'eyeOff';
});

const passwordIconClassList = computed(() => {
  return inputValue.value && 'active';
});
// [END] Computed

// [START] Methods
const handleFocus = (): void => {
  input.value?.focus();
};

const handleCancel = (): void => {
  const target = (input.value as HTMLInputElement);
  if (!target) return;
  target.value = '';
  target.dispatchEvent(new Event('input', { bubbles: true }));
};

const handleInput = ($event: InputEvent) => {
  const targetValue = ($event.target as HTMLInputElement).value;
  let result: string | number;

  // // Если не задана маска или тип поля !== phone, передать нативное значение инпута
  if (!props.maskOptions || props.type !== 'phone') {
    result = targetValue;
  }

  // В противном случае передать значение unmasked
  result =
    props.type === 'phone'
      ? `7${mask.value.unmasked(targetValue)}`
      : mask.value.unmasked(targetValue);

  emits('update:modelValue', result);

  if (props.showResultsByInput) {
    emits('search', result);
  }
};

const handleSearch = (): void => {
  showSearchResults.value = true;
  handleFocusSearchResults();

  // TODO: Нужно как-то получить unmasked, если не обходимо
  // emits('search', (props.type === 'phone') ? `+7${phoneValue.unmasked}` : value.value)
  emits('search', props.modelValue);
};

const handleFocusSearchResults = (): void => {
  searchResultsElement.value?.focus();
};

const handleTogglePassword = (): void => {
  if (!inputValue.value) return;

  if (passwordInputType.value === 'password') {
    passwordInputType.value = 'text';
  } else {
    passwordInputType.value = 'password';
  }
};
// [END] Methods

// [START] Directive methods
const handleClickOutside = [
  () => {
    showSearchResults.value = false;
  },
  {
    ignore: ['contol'],
  },
] as any;
// [END] Directive methods

// Hooks

// onMounted(() => {
//   mask = new Mask(vMaskaOptions.value);
// })
</script>
