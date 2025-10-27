
<template>
  <section class="news-view">
    <SmBreadcrumbs :items="breadcrumbs" />

    <sm-articles-list
      :title="t('news_title')"
      :list="newsList"
      :warning-text="t('no_news')"
      :link-title="t('breadcrumbs.all_news')"
      router-name="News"
      detail-router-name="NewsDetail"
    />
  </section>
</template>

<i18n src="@/views/home/messages.json"></i18n>
<script lang="ts" setup>
import { Article } from '@/@types/components/articles'
import { inject, ref } from "vue";
import { useI18n } from 'vue-i18n';
import { useCommon } from '@/composables/common';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue'
import SmArticlesList from '@/components/common/SmArticles/SmArticlesList.vue';

// Global

const { t } = useI18n();
const $common = useCommon()
const $bus: any = inject('bus')

// Data

const newsList = ref<Article[] | []>()
const isLoading = ref<boolean>(true)
const breadcrumbs = ref([
  {
    text: t('breadcrumbs.home'),
    route: { name: "Home" },
  },
  {
    text: t('breadcrumbs.all_news'),
  },
])

// LC Hooks

$common
  .fetchEventBlockData(true)
  .then((result) => {
    newsList.value = result
      .News
      .map((item: any) => ({
        id: item?.ID,
        img: item.HasImage ? item.ImageLink : null,
        title: item.Header
      })) || []

    isLoading.value = false
    $bus.emit('eventBlockDataIsLoaded')
  })
</script>