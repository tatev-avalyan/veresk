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
      :warning-text="t('no_news')"
      :list="newsList"
      router-name="News"
      detail-router-name="NewsDetail"
      show-link-in-header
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
import { inject, ref, reactive } from "vue";
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useCommon } from '@/composables/common';
import { useNews } from '@/composables/news';
import SmArticle from '@/components/common/SmArticles/SmArticle.vue'
import SmArticlesList from '@/components/common/SmArticles/SmArticlesList.vue';
import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue'
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';

// Global

const { t } = useI18n();
const $route = useRoute()
const $bus: any = inject('bus')
const $common = useCommon()
const $news = useNews()

// Data

const isLoading = ref<boolean>(true)
const article = reactive<IArticleDetail>({
  id: null,
  img: '',
  title: '',
  date: '',
  text: '',
  files: []
})
const newsList = ref<IArticle[] | []>([])

const breadcrumbs = ref([
  {
    text: t('breadcrumbs.home'),
    route: { name: "Home" },
  },
  {
    text: t('breadcrumbs.all_news'),
    route: { name: "News" }
  },
])

// LC hooks

$news
  .fetchNewsById(+$route.params.id)
  .then(({ ID, ImageLink, Header, Created, Text, Files }) => {
    article.id = ID;
    article.img = ImageLink;
    article.title = Header;
    article.date = Created;
    article.text = Text;
    article.files = Files;

    document.title = document.title.replace(/_newsName_/, Header);

    breadcrumbs.value.push({ text: Header })

    isLoading.value = false
  })

$common
  .fetchEventBlockData(true)
  .then((result) => {
    newsList.value = result
      .News
      .map((item: any, i: number) => {
        if (i < 5) {
          return {
            id: item?.ID,
            img: item.HasImage ? item.ImageLink : null,
            title: item.Header
          }
        }
      })
      .filter((item: IArticle) => (
        item.id !== +$route.params.id
      )) || []

    isLoading.value = false
    $bus.emit('eventBlockDataIsLoaded')
  })
</script>