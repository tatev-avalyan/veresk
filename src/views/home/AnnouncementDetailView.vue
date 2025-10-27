<template>
  <section class="news-detail-view">
    <sm-breadcrumbs :items="breadcrumbs" />

    <sm-loader v-if="isLoading" />

    <sm-article
      v-else
      v-bind="article"
      class="news-detail-view__article"
    />

    <sm-articles-list
      :title="t('more_news')"
      :link-title="t('breadcrumbs.all_annoucements')"
      :warning-text="t('no_announcements')"
      :list="annoucementsList"
      router-name="Announcements"
      detail-router-name="AnnouncementDetail"
      show-link-in-header
      :show-covers="false"
      :loading="isLoading"
      class="news-detail-view__more"
    />
  </section>
</template>

<i18n src="@/views/home/messages.json"></i18n>
<script
  lang="ts"
  setup
>
import '@/views/home/style.scss'
import { IArticle, IArticleDetail } from '@/@types/components/articles';
import { IAnnouncementInfo } from '@/@types/api/common';
import { inject, reactive, ref } from "vue";
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useCommon } from '@/composables/common';
import SmArticle from '@/components/common/SmArticles/SmArticle.vue'
import SmArticlesList from '@/components/common/SmArticles/SmArticlesList.vue';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue'
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';

// Global

const { t } = useI18n();
const $route = useRoute()
const $bus: any = inject('bus')
const $common = useCommon()

// Data

const isLoading = ref<boolean>(false)
// const article = ref<IArticleDetail | null>(null)
const article = reactive<IArticleDetail>({
  id: null,
  title: '',
  date: '',
  text: '',
  files: []
})
const annoucementsList = ref<IArticle[] | []>([])

const breadcrumbs = ref([
  {
    text: t('breadcrumbs.home'),
    route: { name: "Home" },
  },
  {
    text: t('breadcrumbs.all_annoucements'),
    route: { name: "Announcements" }
  },
])

// Methods

const fetchData = () => {
  isLoading.value = true

  $common
    .fetchEventBlockData(true)
    .then((result) => {
      const announcement: IAnnouncementInfo | null = result
        .Announcements
        .find((announce) => (
          announce.ID === +$route.params.id
        )) || null

      if (announcement) {
        const { ID, Created, Header, Text, Files } = announcement;

        article.id = ID;
        article.title = Header;
        article.date = Created;
        article.text = Text;
        article.files = Files || [];

        document.title = document.title.replace(/_eventName_/, Header);
      }

      breadcrumbs.value.push({ text: article.title })

      result
        .Announcements
        .filter((item: IAnnouncementInfo) => item.ID !== +$route.params.id)
        .map((item: IAnnouncementInfo, i: number) => {
          if (i < 3) {
            annoucementsList.value = [
              ...annoucementsList.value,
              {
                id: item.ID,
                title: item.Header,
                date: item.Created,
                text: item.Text,
                files: item.Files
              }
            ]
          }
        })

      isLoading.value = false
      $bus.emit('eventBlockDataIsLoaded')
    })
}

// LC hooks

fetchData()
</script>