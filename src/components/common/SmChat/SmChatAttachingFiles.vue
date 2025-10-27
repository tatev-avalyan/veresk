<template>
  <div>
    <input
      ref="fileInputElement"
      type="file"
      :multiple="props.multiply"
      class="attaching-files__input"
      @change="handleChangefileInputElement"
    />

    <div
      v-if="files.length"
      class="files-preview"
    >
      <div
        v-for="(item, index) in files"
        :key="`file-${index}`"
        class="files-preview__item"
      >
        <div
          v-if="item.type === 'image'"
          class="files-preview__image"
        >
          <img
            :src="item.url"
            :alt="item.file?.name"
          />
        </div>
        <SmIcon
          v-else
          :name="item.type === 'pdf' ? 'FilePdf' : 'FileText'"
          class="files-preview__icon"
        />
        <div class="files-preview__info">
          <p class="files-preview__name">{{ item.name }}</p>
          <p class="files-preview__size">{{ item.size }}</p>
        </div>
        <SmIconButton
          icon-name="Cross"
          class="files-preview__remove"
          @click="handleRemoveAttachedFile(index)"
        />
      </div>
    </div>
    <sm-alert
      v-if="isFileAlert"
      type="error"
      :footer-button-text="t('accept')"
      class="attaching-files__alert"
      @footer-click="handleCloseFileAlert"
    >
      <p>
        {{ t('big_file_text', { n: props.maxSizeMb }) }}
      </p>
      <p
        v-for="(name, nameIndex) in bigFilesNames"
        :key='nameIndex'
      >
        {{ name }}
      </p>
    </sm-alert>
  </div>
</template>

<i18n src="@/components/common/SmChat/messages.json"></i18n>

<script lang="ts" setup>
import type { IFileData } from '@/@types/common'
import { useI18n } from 'vue-i18n';
import { defineExpose, ref } from 'vue';
import { truncateText } from '@/utils/truncateText';
import { convertBytesToSpecifiedFormat, convertBytesToSpecifiedValue } from '@/utils/convertBytes';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmIconButton from '@/components/ui/buttons/SmIconButton/SmIconButton.vue';
import SmAlert from '@/components/ui/SmAlert/SmAlert.vue';

// [START] Types and interfaces
type IsMultiply = boolean;
// [END] Types and interfaces

// [START] Composables
const { t } = useI18n()
// [END] Composables

// [START] Props
const props = withDefaults(
  defineProps<{
    modelValue: IFileData[] | [];
    multiply?: IsMultiply;
    maxSizeMb?: number | null;
  }>(),
  {
    multiply: false,
    maxSizeMb: null,
  },
);
// [END] Props

// [START] Emits
const emits = defineEmits<{
  (e: 'update:modelValue', files: IFileData[]): void;
}>();
// [END] Props

// [START] Variables
const fileInputElement = ref<HTMLInputElement | null>(null);
const files = ref<IFileData[]>(props.modelValue);
const isFileAlert = ref<boolean>(false);
const bigFilesNames = ref<string[]>([]);
// [END] Variables

// [START] Methods
const attachFiles = () => {
  fileInputElement.value?.click();
};

const clearFiles = () => {
  if (!fileInputElement.value) return;

  files.value = [];
  emits('update:modelValue', files.value);
};

const handleChangefileInputElement = (event: Event) => {
  const fileList: FileList | null = (event.target as HTMLInputElement).files;

  if (!fileList) return;

  for (let index = 0; index < fileList.length; index++) {
    let type: IFileData['type'] = getFileType(fileList.item(index));
    let url: IFileData['url'] = URL.createObjectURL(fileList[index]);

    const nameParts: string[] = fileList[index].name.split('.');
    const ext: string = nameParts.splice(-1)[0];
    const nameWithoutExt: string = nameParts.join('_');
    const name: string = truncateText(nameWithoutExt, 18) + '.' + ext;

    const isFileSizeAcceptable = checkFileSize(fileList[index].size);

    if (!isFileSizeAcceptable) {
      const nameForList = `- ${fileList[index].name}`;
      bigFilesNames.value.push(nameForList);
      continue;
    }

    const newFile: IFileData = {
      file: fileList[index],
      type: type,
      url: url,
      size: convertBytesToSpecifiedFormat(fileList[index].size || 0),
      name,
    };

    files.value = [...files.value, newFile];
    emits('update:modelValue', files.value);
  }

  if (!bigFilesNames.value.length) return;
  isFileAlert.value = true;
};

const getFileType = (file: File | null): IFileData['type'] => {
  if (!file) return 'other';

  if (file.type.match(/^image/g)) {
    return 'image';
  } else if (file.type === 'application/pdf') {
    return 'pdf';
  } else {
    return 'other';
  }
};

const handleRemoveAttachedFile = (index: number) => {
  files.value.splice(index, 1);

  emits('update:modelValue', files.value);
};

const checkFileSize = (fileSize: number) => {
  if (!fileSize || !props.maxSizeMb) return true;
  const fileSizeMb: number = convertBytesToSpecifiedValue(fileSize, 'MB');
  return fileSizeMb < props.maxSizeMb;
};

const handleCloseFileAlert = () => {
  isFileAlert.value = false;
  bigFilesNames.value = [];
};
// [END] Methods

// Вызов методов из родительского компонента
defineExpose({
  attachFiles,
  clearFiles,
});
</script>
