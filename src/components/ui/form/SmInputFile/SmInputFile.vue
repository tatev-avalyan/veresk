<template>
  <div class="input-file">
    <input
      ref="fileInputElement"
      :id="id"
      type="file"
      :multiple="props.multiply"
      :accept="accept"
      class="input-file__input"
      @change="handleChangefileInputElement"
    />

    <sm-button
      type="text"
      class="input-file__add-button"
      @click="attachFiles()"
    >
      <sm-icon
        name="plus"
        class="input-file__add-icon"
      />
      {{ t('add_button') }}
    </sm-button>

    <ul
      v-if="files.length"
      class="input-file__preview"
    >
      <li
        v-for="(item, index) in files"
        :key="`file-${index}`"
        class="input-file__item"
      >
        <div
          v-if="item.type === 'image'"
          class="input-file__image"
        >
          <img
            :src="item.url"
            :alt="item.file?.name"
          />
        </div>
        <SmIcon
          v-else
          :name="item.type === 'pdf' ? 'FilePdf' : 'FileText'"
          class="input-file__icon"
        />
        <div class="input-file__info">
          <p class="input-file__name">{{ item.name }}</p>
          <p class="input-file__size">{{ item.size }}</p>
        </div>
        <SmIconButton
          icon-name="Cross"
          class="input-file__remove"
          @click="handleRemoveAttachedFile(index)"
        />
      </li>
    </ul>

    <p
      v-if="error.length"
      class="input-file__error"
      v-html="errorString"
    ></p>
  </div>
</template>

<i18n src="@/components/ui/form/SmInputFile/messages.json"></i18n>

<script lang="ts" setup>
import { defineExpose, ref, getCurrentInstance, computed } from 'vue';

import { useI18n } from 'vue-i18n';

import { truncateText } from '@/utils/truncateText';
import { convertBytesToSpecifiedFormat } from '@/utils/convertBytes';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmIconButton from '@/components/ui/buttons/SmIconButton/SmIconButton.vue';
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';

import { IInputFileProps } from '@/@types/components/ui/forms'
import { IFileData, FileType } from '@/@types/common';

import '@/components/ui/form/SmInputFile/style.scss';

// Composables
const { t } = useI18n()

// [START] Props
const props = withDefaults(defineProps<IInputFileProps>(), {
  multiply: false,
  accept: () => [],
  id: '',
  maxSize: 0,
  maxFileNumber: 0
});
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', files: IFileData[]): void;
  (e: 'change', data: {
    files: IFileData[],
    error: string[]
  }): void;
}>();
// [END] Emits

// [START] Variables
const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);
const fileInputElement = ref<HTMLInputElement | null>(null);
const files = ref<IFileData[]>(props.modelValue);
const error = ref<string[]>([])
const totalSize = ref<number>(0)
// [END] Variables

// Computed
const id = computed(() => props.id || `input-${uid.value}`);

const accept = computed((): string => (
  props
    .accept
    .map((type) => (
      `.${type}`
    ))
    .join(', ')
))

const errorString = computed((): string => {
  if (error.value.length) {
    return error.value.join('.<br>')
  }

  return ''
})

// [START] Methods
const attachFiles = () => {
  fileInputElement.value?.click();
};

const clearFiles = () => {
  if (!fileInputElement.value) return;

  files.value = [];
  emits('update:modelValue', files.value);
  emits('change', {
    files: files.value,
    error: []
  })
};

const handleChangefileInputElement = (event: Event) => {
  const fileList: FileList | null = (event.target as HTMLInputElement).files;
  totalSize.value = 0
  error.value = []

  if (!fileList) return;

  for (let index = 0; index < fileList.length; index++) {
    let type: FileType = getFileType(fileList.item(index));
    let url: string = URL.createObjectURL(fileList[index]);

    const nameParts: string[] = fileList[index].name.split('.');
    const ext: string = nameParts.splice(-1)[0];
    const nameWithoutExt: string = nameParts.join('_');

    const newFile: IFileData = {
      file: fileList[index],
      type: type,
      url: url,
      size: convertBytesToSpecifiedFormat(fileList[index].size || 0),
      originalSize: fileList[index].size,
      name: truncateText(nameWithoutExt, 18) + '.' + ext,
    };

    files.value = [...files.value, newFile];
  }

  checkValidation()

  emits('update:modelValue', files.value);

  emits('change', {
    files: files.value,
    error: error.value
  })
};

const handleRemoveAttachedFile = (index: number) => {
  totalSize.value = 0
  error.value = []

  files.value.splice(index, 1);

  checkValidation()

  emits('update:modelValue', files.value);

  emits('change', {
    files: files.value,
    error: error.value
  })
};

const getFileType = (file: File | null): FileType => {
  if (!file) return 'other';

  if (file.type.match(/^image/g)) {
    return 'image';
  } else if (file.type === 'application/pdf') {
    return 'pdf';
  } else {
    return 'other';
  }
};

const checkValidation = () => {
  files
    .value
    .map((file: IFileData) => {
      totalSize.value = totalSize.value + (file.originalSize || 0)
    })

  if (props.maxSize && totalSize.value > props.maxSize) {
    error.value = [
      ...error.value,
      t('errors.exceeded_size')
    ]
  }

  if (props.maxFileNumber && files.value.length >= props.maxFileNumber) {
    error.value = [
      ...error.value,
      t('errors.exceeded_number')
    ]
  }
}
// [END] Methods

// Вызов методов из родительского компонента
defineExpose({
  attachFiles,
  clearFiles,
});
</script>