<template>
  <div
    class="select"
    :class="classList"
    @resize="setRootElementDOMRect()"
    @click.stop
    v-click-outside="onHideList"
    ref="rootElement"
  >
    <div
      class="select__wrapper"
      :style="computeWrapperStyle"
    >
      <div class="select__selected-options">
        <span
          v-for="(item, index) in selectedOptions"
          :key="`selected-option-${index}`"
          class="select__selected-option"
        >
          {{ getSelectedOptionTitle(item) }}
          <sm-icon
            name="Cross"
            class="select__remove-selected"
            @click="handleRemoveItem(item)"
          />
        </span>

        <span
          v-if="selectedOption && multiselect"
          class="select__input"
        >
          {{ getSelectedOptionTitle(selectedOption) }}
        </span>

        <span
          v-if="isMultiselectWithSearch"
          :key="updatingKey"
          :disabled="disabled"
          contenteditable
          ref="inputAltElement"
          class="select__input"
          @input="handleInputAlt()"
          @keydown.down="handleFocusList()"
          @keyup="handleKeyupInputAlt($event)"
          @click.stop
          @focus="onShowList()"
        >{{ searchString }}</span>

        <input
          v-if="!isMultiselect && props.search"
          v-model="searchString"
          ref="inputElement"
          :readonly="!hasSearch"
          autocomplete="off"
          :placeholder="placeholder"
          :disabled="disabled"
          class="select__input"
          @focus="onShowList()"
          @input="handleInput()"
          @keydown.down="handleFocusList()"
          @keyup.enter="handleSelectItem(undefined)"
        />

        <span
          v-else
          class="select__input"
        >
          {{ searchString }}
        </span>

        <label
          v-if="hasLabel"
          class="select__label"
          v-html="label"
          @click="handleToggle()"
        ></label>
      </div>

      <div class="select__icons-wrapper">
        <template v-if="!loading">
          <sm-icon
            v-if="showClearIcon"
            name="Cross"
            class="select__icon select__icon--clear"
            @click="handleClear()"
          />
          <sm-icon
            v-if="!disabled"
            :name="toggleIcon"
            class="select__icon select__icon--toggle"
            @click="handleToggle()"
          />
        </template>
        <default-preloader v-else></default-preloader>
      </div>

      <teleport to="body">
        <div
          v-show="showList"
          :style="dropdownStyles"
          @click.stop
          role="menu"
          class="select__list-wrapper"
        >
          <ul
            ref="listElement"
            tabindex="0"
            class="select__list"
          >
            <li
              v-for="(item, index) in filteredOptions"
              :key="`list-item-${index}`"
              role="menuitem"
              tabindex="0"
              class="select__list-item"
              :class="{
      'select__list-item--active': isFirstItemHighlighted(index),
    }"
              @click="handleSelectItem(item)"
              @keyup.enter="handleSelectItem(item)"
            >
              <slot
                name="searchItem"
                :item="item"
              >
                <div class="select__item-content">
                  <p
                    class="select__item-title"
                    v-html="item.title"
                  ></p>
                  <p
                    v-if="item.subtitle"
                    class="select__item-subtitle"
                    v-html="item.subtitle"
                  ></p>
                </div>
                <sm-icon
                  v-if="isItemSelected(item)"
                  name="Check"
                  class="select__item-icon"
                />
              </slot>
            </li>
          </ul>

          <div
            v-if="isMultiselectWithSearch && list.length"
            class="select__select-all"
          >
            <SmTextButton
              type="primary"
              @click="handleSelectAll()"
            >
              <sm-icon name="Plus" /> Выбрать все ({{ list.length }})
            </SmTextButton>
          </div>

          <slot name="dropdown-footer"></slot>
        </div>
      </teleport>
    </div>

    <p
      v-if="hasHint && !hasError"
      class="select__hint"
      v-html="hint"
    ></p>
    <p
      v-if="hasError"
      class="select__error"
      v-html="error"
    ></p>
  </div>
</template>

<script
  lang="ts"
  setup
>
import type { ISelectOption, ISelectProps, SelectModelValue } from '@/@types/components/ui/forms';

import { ref, computed, onMounted, watch } from 'vue';
import { truncateText } from '@/utils/truncateText';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';
import DefaultPreloader from '@/components/ui/preloaders/DefaultPreloader/DefaultPreloader.vue';

import './style.scss';

// [START] Props
const props = withDefaults(defineProps<ISelectProps>(), {
  modelValue: null,
  options: () => [],
  search: false,
  multiselect: false,
  loading: false,
  clear: true,
  disabled: false,
  dontChangeColorWhenDisabled: false,
});
// [END] Props

// [SATRT] Emits
const emits = defineEmits<{
  (
    e: 'update:modelValue',
    value: SelectModelValue,
  ): void;
}>();
// [END] Emits

// [START] Variables
const rootElement = ref<HTMLElement | null>(null);
const inputElement = ref<HTMLElement | null>(null);
const listElement = ref<HTMLElement | null>(null);
const inputAltElement = ref<HTMLElement | null>(null);

const selectedOption = ref<ISelectOption | null>(null);
const selectedOptions = ref<ISelectOption[]>([]);
const list = ref<ISelectOption[]>(props.options);
// const listOptions = toRef(props, 'options');

const showList = ref<boolean>(false);
const searchString = ref<string | null>(null);
const hightlightFirstItem = ref<boolean>(false);
const updatingKey = ref<number>(0);
const rootElementDOMRect = ref<DOMRect | null>(null);
const searchProcess = ref(false);
// [END] Variables

// [START] Computed
const computeWrapperStyle = computed(() => {
  if (props.multiselect && props.search && !selectedOptions.value.length) {
    return {
      justifyContent: 'space-between',
    };
  }
  return {};
});

const classList = computed((): string => {
  const hasContent =
    searchString.value?.length ||
    selectedOption.value ||
    selectedOptions.value.length;
  const hasError = props.error?.length;
  const hasList = showList.value;
  const isMultiselectWithSearch = props.multiselect && props.search;
  const isDisabled = props.disabled;

  return [
    hasContent && 'select--contented',
    hasError && 'select--error',
    hasList && 'select--has-list',
    isMultiselectWithSearch && 'select--multiselect-search',
    isDisabled && 'select--disabled',
    props.dontChangeColorWhenDisabled && 'select--default-color',
  ]
    .filter(Boolean)
    .join(' ');
});

const isMultiselectWithSearch = computed(
  () => props.multiselect && props.search,
);
const showClearIcon = computed(() => {
  if (!props.clear) return false;

  return (
    searchString.value || (isMultiselect.value && selectedOptions.value.length)
  );
});

const isFirstItemHighlighted = (index: number): boolean =>
  index === 0 && hightlightFirstItem.value;

const isItemSelected = (item: ISelectOption): boolean =>
  !!selectedOptions.value.find((option) => option.value === item.value);

const dropdownStyles = computed(() => {
  if (!rootElementDOMRect.value) return '';

  return {
    top: rootElementDOMRect.value.y + rootElementDOMRect.value.height + 'px',
    left: rootElementDOMRect.value.x + 'px',
    width: rootElementDOMRect.value.width + 'px',
  };
});

const searchSubstrings = computed<string[]>(() => {
  if (!searchString.value) return [];

  return searchString.value
    .split(' ')
    .map((substring) => escapeRegExp(substring));
});

const filteredOptions = computed(() => {
  let currentFilteredOptions = props.options;

  if (props.multiselect && selectedOptions.value?.length) {
    currentFilteredOptions = currentFilteredOptions.filter((option) => {
      for (let i = 0; i < selectedOptions.value.length; i++) {
        const currentSelectedOptionValue = selectedOptions.value[i].value;

        if (currentSelectedOptionValue === option.value) return false;
      }

      return true;
    });
  } else if (selectedOption.value) {
    currentFilteredOptions = currentFilteredOptions.filter(
      (option) => option.value !== (selectedOption.value as ISelectOption).value,
    );
  }

  if (searchProcess.value && searchString.value) {
    currentFilteredOptions = getTextFilteredOptions(currentFilteredOptions);
  }

  return currentFilteredOptions;
});

const toggleIcon = computed(() => `Chevron${showList.value ? 'Up' : 'Down'}`);
const isMultiselect = computed(() => props.multiselect);
const hasSearch = computed(() => props.search);
const hasLabel = computed(() => Boolean(props.label));
const hasHint = computed(() => Boolean(props.hint));
const hasError = computed(() => Boolean(props.error));

// [END] Computed

// [START] Hooks
onMounted((): void => {
  init();
});
// [END] Hooks

watch(
  () => props.modelValue,
  () => init(),
);

// [START] Methods
const init = (): void => {
  const { modelValue, multiselect, options, search } = props;

  if (!modelValue) return;

  if (multiselect) {
    selectedOptions.value =
      (options as ISelectOption[]).filter((item: ISelectOption): boolean =>
        (modelValue as (string | number)[]).includes(item.value),
      ) || [];

    if (search) searchString.value = '';
  } else {
    selectedOption.value =
      (options as ISelectOption[]).find(
        (item: ISelectOption): boolean => item.value === modelValue,
      ) || null;

    searchString.value = selectedOption.value?.title || null;
  }
};

const getSelectedOptionTitle = (option: ISelectOption): string => {
  const optionText = option.keyPropName ? option.keyPropName : option.title;
  return props.multiselect ? truncateText(optionText, 17, '...') : optionText;
};

const handleToggle = (): void => {
  if (props.disabled) return;
  else if (showList.value) onHideList();
  else onShowList();
};

function onShowList() {
  setRootElementDOMRect();
  addDropdownListeners();

  showList.value = true;

  if (props.search) {
    if (props.multiselect) inputAltElement.value?.focus();
    else inputElement.value?.focus();
  }
}

function onHideList() {
  removeDropdownListeners();

  if (props.multiselect) searchString.value = '';

  searchProcess.value = false;
  showList.value = false;
}

const handleSelectItem = (option: ISelectOption | undefined): void => {
  searchProcess.value = false;
  let optionOrig: ISelectOption | null = null;

  if (option === undefined) {
    if (selectedOptions.value.length || selectedOption.value) return;

    optionOrig =
      props.options.find((item) => item.value === props.options[0].value) ||
      null;
  } else {
    optionOrig =
      props.options.find((item) => item.value === option.value) || null;
  }

  if (props.multiselect) {
    if (!optionOrig) return;

    selectOption(optionOrig);

    searchString.value = '';

    const selected = selectedOptions.value?.map((option) => option.value) || [];

    emits('update:modelValue', selected);
  } else {
    hightlightFirstItem.value = false;

    if (!optionOrig) return;

    selectOption(optionOrig);

    searchString.value = optionOrig.title || '';

    emits('update:modelValue', selectedOption.value?.value || '');
    handleToggle();
  }
};

const handleClear = (): void => {
  selectedOption.value = null;
  selectedOptions.value = [];
  searchProcess.value = false;
  searchString.value = '';

  if (props.multiselect) {
    emits('update:modelValue', []);
  } else {
    emits('update:modelValue', '');
  }
};

const handleFocusList = (): void => {
  handleToggle();
  listElement.value?.focus();
};

const handleInput = (): void => {
  hightlightFirstItem.value = true;
  searchProcess.value = true;
};

const handleInputAlt = (): void => {
  hightlightFirstItem.value = true;
  searchProcess.value = true;
};

const handleKeyupInputAlt = (event: KeyboardEvent): void => {
  if (event.key === 'Enter') {
    handleSelectItem(undefined);
  }

  const value = inputAltElement.value?.innerText || null;
  searchProcess.value = true;
  searchString.value = value;
};

const handleSelectAll = (): void => {
  searchString.value = '';

  const selected = props.options.map((option) => option.value) || [];

  emits('update:modelValue', selected);

  handleToggle();
};

const handleRemoveItem = (option: ISelectOption): void => {
  const index = selectedOptions.value.findIndex(
    (item) => item.value === option.value,
  );

  unselectOption(index);

  searchProcess.value = false;
  searchString.value = '';

  emits(
    'update:modelValue',
    selectedOptions.value.map((item) => item.value),
  );
};

const selectOption = (option: ISelectOption): void => {
  if (props.multiselect) {
    selectedOptions.value.push(option);
  } else {
    selectedOption.value = option;
  }
};

const unselectOption = (index: number): void => {
  if (props.multiselect) {
    selectedOptions.value.splice(index, 1);
  }
};

function getTextFilteredOptions(list: ISelectOption[]) {
  const substringsRegexp = searchSubstrings.value.map(
    (substring) => `(?=.*${escapeRegExp(substring.toLocaleLowerCase())})`,
  );
  const searchRegexp = new RegExp(`${substringsRegexp.join('')}`, 'g');

  return [...list]
    .filter((item: ISelectOption) => {
      return item.title && item.title.toLocaleLowerCase().match(searchRegexp);
    })
    .map((item: ISelectOption): ISelectOption => {
      const regex = new RegExp(`${searchSubstrings.value.join('|')}`, 'gi');

      return {
        ...item,
        title: item.title.replace(
          regex,
          (match) => `<strong>${match}</strong>`,
        ),
      };
    });
}

function setRootElementDOMRect() {
  if (!rootElement.value) return;

  rootElementDOMRect.value = rootElement.value.getBoundingClientRect();
}

function escapeRegExp(string: string) {
  return string.replace(/[/\-\\^$*+?.()|[\]{}]/g, '\\$&'); // экранируем спецсимволы
}

function addDropdownListeners() {
  document.addEventListener('scroll', setRootElementDOMRect);
  window.addEventListener('resize', setRootElementDOMRect);
}

function removeDropdownListeners() {
  document.removeEventListener('scroll', setRootElementDOMRect);
  window.removeEventListener('resize', setRootElementDOMRect);
}
</script>
