
<template>
  <section class="news-view">
    <SmBreadcrumbs :items="breadcrumbs" />

    <sm-articles-list
      :title="t('announcements_title')"
      :link-title="t('breadcrumbs.all_news')"
      :warning-text="t('no_announcements')"
      :list="annoucementsList"
      router-name="Announcements"
      detail-router-name="AnnouncementDetail"
      :show-covers="false"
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

const annoucementsList = ref<Article[] | []>()
const isLoading = ref<boolean>(false)
const breadcrumbs = ref([
  {
    text: t('breadcrumbs.home'),
    route: { name: "Home" },
  },
  {
    text: t('breadcrumbs.all_annoucements'),
  },
])

// Methods

const fetchData = () => {
  isLoading.value = true

  $common
    .fetchEventBlockData(true)
    .then((result) => {
      annoucementsList.value = result
        .Announcements
        .map((item: any) => ({
          id: item?.ID,
          title: item.Header
        })) || []

      isLoading.value = false
      $bus.emit('eventBlockDataIsLoaded')
    })
}

// LC Hooks

fetchData()
</script>