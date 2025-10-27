<template>
  <section class="home-view__content">
    <div class="home-view__header">
      <h1 class="home-view__title">{{ t('welcome', [userName]) }}</h1>
    </div>

    <div
      v-if="emergencyWorks.length"
      class="home-view__emergency-works"
    >
      <sm-emergency-work-list :items="emergencyWorks"></sm-emergency-work-list>
    </div>

    <div class="home-view__articles">
      <sm-articles-list
        slider-mode
        :title="t('announcements_title')"
        :warning-text="t('no_announcements')"
        :list="announcementsList"
        :show-covers="false"
        detail-router-name="AnnouncementDetail"
        :loading="isLoading"
      />
    </div>

    <div class="home-view__banners">
      <sm-banners />
    </div>

    <!-- 
      TODO: Переработать сайдбар так, чтобы его можно было подключить на главной странице
      Раньше предполагалось подключать его на странице, но позже это изменитьлось
      Поэтому эленменты сайдбара подключаются на главной для мобильной версии сайте
      Нужно изменить это так, чтобы подключались не элементы сайдбара, а сам сайдбар, и удалить лишнюю логику 
    -->
    <!-- <div class="home-view__sideinfo">
      <div class="home-view__sideinfo-row">
        <sm-requests-card class="home-view__sideinfo-item" />
        <sm-payment-card
          :count="1"
          :cost="1"
          class="home-view__sideinfo-item"
        />
        <sm-meters-card
          :count="1"
          class="home-view__sideinfo-item home-view__sideinfo-item--meters"
        />
      </div>
      <div class="home-view__sideinfo__row">
        <sm-verification-alert class="home-view__sideinfo-item" />
      </div>
    </div> -->

    <div class="home-view__articles">
      <sm-articles-list
        slider-mode
        :title="t('news_title')"
        :warning-text="t('no_news')"
        :link-title="t('breadcrumbs.all_news')"
        :list="newsList"
        router-name="News"
        detail-router-name="NewsDetail"
        :loading="isLoading"
      />
    </div>
  </section>
</template>

<i18n src="@/views/home/messages.json"></i18n>

<script
  lang="ts"
  setup
>
// Modules
import { computed, inject, ref } from "vue";

// Composables
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';
import { useEmergencyWorks } from "@/composables/useEmergencyWorks";

// Components
import SmArticlesList from '@/components/common/SmArticles/SmArticlesList.vue';
import SmBanners from '@/components/home/SmBanners/SmBanners.vue';
import SmEmergencyWorkList from '@/components/common/SmEmergencyWorkList/SmEmergencyWorkList.vue';

// Types
import { IArticle } from '@/@types/components/articles'
import { INewsInfo, IAnnouncementInfo, IEventBlockData } from '@/@types/api/common';
import { IEmergencyWork } from '@/@types/common';

// Styles
import '@/views/home/style.scss';

// Composables

const { t } = useI18n();
const store = useStore();
const { fetchEmergencyWorksList } = useEmergencyWorks();

// Injects

const $bus: any = inject('bus');

// Data

const newsList = ref<IArticle[]>([])
const announcementsList = ref<IArticle[]>([])
const emergencyWorks = ref<IEmergencyWork[]>([]);
const isLoading = ref<boolean>(true);

// Computed

const userName = computed((): string => {
  return store.getters['user/getUser']?.fio?.split(' ')[1] || '';
})

// Methods

const fetchEventBlockData = async () => {
  try {
    const result: IEventBlockData = await store.dispatch('common/fetchEventBlockData', true);

    newsList.value = result
      .News
      .map((item: INewsInfo) => ({
        id: item.ID,
        img: item.HasImage ? item.ImageLink : null,
        title: item.Header
      })) || [];

    announcementsList.value = result
      .Announcements
      .map((item: IAnnouncementInfo) => ({
        id: item?.ID,
        title: item.Header,
        date: item.Created
      })) || [];
  } catch (error) {
    console.error('Ошибка при получении данных блока событий:', error);
  } finally {
    $bus.emit('eventBlockDataIsLoaded')
  }
}

const fetchEmergencyWorks = async () => {
  try {
    emergencyWorks.value = await fetchEmergencyWorksList();
  } catch (error) {
    console.error('Ошибка при получении аварийных работ:', error);
  }
}

const init = async () => {
  isLoading.value = true;

  try {
    await fetchEmergencyWorks();
    await fetchEventBlockData();
  } catch (error) {
    console.error('Ошибка при инициализации:', error);
  } finally {
    isLoading.value = false;
  }
}

// LC Hooks

init()
</script>