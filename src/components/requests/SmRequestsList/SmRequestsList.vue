<template>
  <div class="requests-list">

    <!-- <pre>{{ requestsGroups }}</pre> -->

    <div
      v-for="(group, i) in requestsGroups"
      :key="`requests-group-${i}`"
      class="requests-list__group"
    >
      <p
        v-if="!isCurrentYear(group.year)"
        class="requests-list__year"
      >
        {{ group.year }} {{ t('year_field') }}
      </p>

      <ul class="requests-list__list">
        <li
          v-if="showCreatingButton && i === 0"
          class="requests-list__item requests-list__item--new"
        >
          <div class="requests-list__item-wrap">
            <sm-second-button
              class="requests-list__new-request-button"
              @click="handleCreateRequest()"
            >
              {{ t('create_request') }}
            </sm-second-button>
          </div>
        </li>

        <li
          v-for="(item, j) in group.requests"
          :key="`request-${j}`"
          @click="handlerClickRequest(item.requestId)"
          class="requests-list__item"
        >
          <div class="requests-list__header">
            <p class="requests-list__title">
              {{ t('request_date_fileld', [getDateTitle(item.date)]) }}
            </p>

            <sm-badge
              v-if="!item.isReaded"
              size="middle"
            ></sm-badge>
          </div>
          <ul class="requests-list__fieldset">
            <li class="requests-list__field">
              {{ t('request_number_field', [item.requestNumber]) }}
            </li>
            <li class="requests-list__field">{{ item.type }}</li>
          </ul>

          <div class="requests-list__status">
            <sm-tag :type="getTagType(item.statusId)">
              {{ item.status }}
            </sm-tag>
          </div>
        </li>
      </ul>

    </div>
  </div>
</template>

<i18n src="@/components/requests/SmRequestsList/messages.json"></i18n>

<script lang="ts" setup>
import { inject, computed } from "vue";
import _ from 'lodash'

import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useRequests } from '@/composables/requests';

import SmBadge from "@/components/ui/SmBadge/SmBadge.vue";
import SmTag from "@/components/ui/SmTag/SmTag.vue";
import SmSecondButton from '@/components/ui/buttons/SmSecondButton/SmSecondButton.vue';

import { IRequest, IRequestsGroups } from "@/@types/requests";
import { Type as TagType } from "@/@types/tags";

import '@/components/requests/SmRequestsList/style.scss'

// Global

const dayjs: any = inject('dayjs')
const { t } = useI18n()
const { getStatusType } = useRequests()
const $router = useRouter()

// Props

const props = withDefaults(defineProps<{
  list: IRequest[] | [];
  showCreatingButton?: boolean
}>(), {
  showCreatingButton: true
})

// Data


// Computed

// TODO: Какая-то ошибка boolean в типе, если поставить верный тип
const requestsGroups = computed((): IRequestsGroups => (
  _.orderBy(
    _.map(
      _.groupBy(
        props.list,
        (request: IRequest) => (
          dayjs(request.date, 'DD.MM.YYYY HH:mm:ss').format('YYYY')
        )
      ),
      (item: IRequest, key: string) => ({
        year: key,
        requests: item
      })
    ),
    'year',
    'desc'
  )
))

// Methods

const handlerClickRequest = (requestId: number) => {
  $router.push({
    name: 'RequestDetail',
    params: { id: requestId }
  })
}

const handleCreateRequest = () => {
  $router.push({ name: 'NewRequest' })
}

const getTagType = (statusId: number): TagType => (
  getStatusType(statusId)
)

const getDateTitle = (date: string): string => (
  dayjs(date, 'DD.MM.YYYY HH:mm:ss').format('D MMMM')
)

const isCurrentYear = (year: number): boolean => (
  dayjs().format('YYYY') === year
)
</script>