<template>
  <section
    class="articles-list"
    :class="classList"
  >
    <div class="articles-list__header">
      <h2 class="articles-list__title">
        {{ props.title }}
      </h2>

      <router-link
        v-if="props.showLinkInHeader"
        :to="{ name: props.routerName }"
        class="articles-list__link"
      >
        {{ props.linkTitle }}
      </router-link>

      <div
        v-if="props.sliderMode && props.list.length"
        class="articles-list__controls"
      >
        <sm-button
          type="secondary"
          size="small"
          :disabled="leftButtonIsDisabled"
          @click="moveLeftHandler()"
        >
          <sm-icon name="ChevronLeft" />
        </sm-button>
        <sm-button
          type="secondary"
          size="small"
          :disabled="rightButtonIsDisabled"
          @click="moveRightHandler()"
        >
          <sm-icon name="ChevronRight" />
        </sm-button>
      </div>
    </div>

    <sm-loader v-if="props.loading"></sm-loader>

    <div
      v-else
      ref="listWrapperElement"
      class="articles-list__list-wrapper"
    >
      <div
        v-if="props.list.length"
        ref="listElement"
        class="articles-list__list"
      >
        <div
          v-for="(article, i) in props.list"
          :key="`article-${i}`"
          class="articles-list__item"
        >
          <article class="article">
            <router-link
              :to="{
                name: props.detailRouterName,
                params: {
                  id: article.id,
                },
              }"
              class="article__cover"
              :class="articleCoverClassList"
            >
              <img
                v-if="props.showCovers && article.img"
                :src="article.img"
                :alt="article.title"
              >

              <p
                v-if="!props.showCovers"
                class="article__cover-text"
              >
                {{ truncateText(article.title, 60) }}
              </p>
            </router-link>

            <router-link
              v-if="props.showCovers"
              :to="{
                name: props.detailRouterName,
                params: {
                  id: article.id,
                },
              }"
              class="article__title"
            >
              {{ article.title }}
            </router-link>
          </article>
        </div>

        <div
          v-if="props.sliderMode && props.routerName.length"
          class="articles-list__item"
        >
          <article class="article">
            <router-link
              :to="{ name: props.routerName }"
              class="article__cover article__cover--arrow"
            >
              <div class="article__icon-wrap">
                <sm-icon
                  name="arrowRight"
                  class="article__icon"
                />
              </div>
            </router-link>

            <router-link
              :to="{ name: props.routerName }"
              class="article__title"
            >
              {{ t('all_news') }}
            </router-link>
          </article>
        </div>
      </div>

      <sm-alert
        v-else
        type="warning"
        :show-icon="false"
        class="articles-list__alert"
      >
        {{ warningText }}
      </sm-alert>
    </div>
  </section>
</template>

<i18n src="@/components/common/SmArticles/messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { computed, ref, onMounted, onDeactivated, inject, nextTick } from "vue";

// Utils
import { truncateText } from '@/utils/truncateText';

// Composables
import { useI18n } from 'vue-i18n';

// Components
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';
import SmAlert from '@/components/ui/SmAlert/SmAlert.vue';
import SmLoader from "@/components/ui/SmLoader/SmLoader.vue";

// Types
import { IArticle } from '@/@types/components/articles'

// Styles
import '@/components/common/SmArticles/style.scss'

// Composable functions

const { t } = useI18n();

// Injects

const $bus: any = inject('bus')

// Props

const props = withDefaults(defineProps<{
  title: string
  sliderMode?: boolean
  list?: IArticle[] | [],
  showCovers?: boolean,
  detailRouterName: string,
  routerName?: string
  showLinkInHeader?: boolean,
  linkTitle?: string,
  warningText?: string
  loading?: boolean
}>(), {
  list: () => [],
  sliderMode: false,
  showCovers: true,
  routerName: '',
  showLinkInHeader: false,
  warningText: '',
  linkTitle: '',
  loading: false,
})

// Data

const listWrapperElement = ref<HTMLElement | null>(null)
const listElement = ref<HTMLElement | null>(null)
const listWidth = ref<number>(0)
const sliderFrame = ref<number>(1)
const frameWidth = ref<number>(0)

// Computed

const classList = computed(() => {
  return [
    { 'articles-list--slider': props.sliderMode }
  ]
})
const leftButtonIsDisabled = computed((): boolean => (
  sliderFrame.value === 1
))
const rightButtonIsDisabled = computed((): boolean => (
  sliderFrame.value === props.list.length - (props.routerName.length ? 1 : 2)
))
const articleCoverClassList = computed((): string => (
  !props.showCovers ? 'article__cover--text' : ''
))
const warningText = computed((): string => (
  (props.warningText.length) ? props.warningText : t('no_articles')
))

// Methods

const setListWidth = () => {
  listWidth.value = (listElement.value?.scrollWidth) ? +listElement.value.scrollWidth : 0
}

const setFrameWidth = () => {
  if (!props.list.length || !listElement.value) {
    frameWidth.value = 0
  }

  frameWidth.value = (props.routerName.length)
    ? listWidth.value / (props.list.length + 1)
    : listWidth.value / props.list.length
}

const moveLeftHandler = () => {
  moveList('left')
  sliderFrame.value--
}
const moveRightHandler = () => {
  moveList('right')
  sliderFrame.value++
}

const moveList = (mode: 'left' | 'right') => {
  let scrollWidth = 0

  if (mode === 'left') {
    scrollWidth = frameWidth.value * (sliderFrame.value - 2)
  }

  if (mode === 'right') {
    scrollWidth = frameWidth.value * sliderFrame.value
  }

  listElement.value?.scrollTo({
    left: scrollWidth,
    behavior: 'smooth'
  })
}

const setWidths = () => {
  setListWidth();
  setFrameWidth();
}

// Hooks

onMounted(() => {
  $bus.on('eventBlockDataIsLoaded', () => {
    nextTick(() => {
      setWidths();
    });

    window.addEventListener('resize', setListWidth);
  })
})

onDeactivated(() => {
  $bus.off('eventBlockDataIsLoaded');

  window.removeEventListener('resize', setListWidth);
})
</script>