<template>
  <div class="article-detail">
    <div class="article-detail__header">
      <h1 class="article-detail__title">{{ props.title }}</h1>

      <time
        datetime=""
        class="article-detail__date"
      >{{ date }}</time>

      <div
        v-if="props.img"
        class="article-detail__cover"
      >
        <img
          :src="props.img"
          :alt="props.title"
        >
      </div>
    </div>

    <div
      class="article-detail__body"
      v-html="props.text"
    ></div>

    <div
      v-if="props.files.length"
      class="article-detail__files"
    >
      <p class="article-detail__files-title">
        {{ t('files_list') }}:
      </p>

      <ul class="article-detail__files-list">
        <li
          v-for="(file, i) in props.files"
          :key="`download-file-${i}`"
          class="article-detail__file"
        >
          <p
            class="article-detail__download-link"
            @click="downloadFileHandler(file)"
          >
            <sm-icon name="download" />
            {{ file.Name }}
          </p>
        </li>
      </ul>
    </div>
  </div>
</template>

<i18n src="@/components/common/SmArticles/messages.json"></i18n>
<script lang="ts" setup>
import '@/components/common/SmArticles/style.scss'
import { IFile } from '@/@types/api/news'
import { computed, inject } from 'vue'
import { useNews } from '@/composables/news';
import { useI18n } from 'vue-i18n';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

// Global

const $dayjs: any = inject('dayjs')
const { t } = useI18n()
const $news = useNews()

// Props

const props = withDefaults(defineProps<{
  title: string,
  date: string,
  img?: string | null,
  text: string,
  files: IFile[] | []
}>(), {
  img: null,
})

// Computed

const date = computed((): string => (
  // 31 июля 2023 года
  $dayjs(props.date, 'DD.MM.YYYY').format('D MMMM YYYY')
))

// Methods

const downloadFileHandler = (file: IFile) => {
  $news.downloadFile(file)
}
</script>