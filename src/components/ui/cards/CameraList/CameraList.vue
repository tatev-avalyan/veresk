<template>
  <div class="camera-card">
    <SmList :list="props.list">
      <template #default="{ item }">
        <div class="camera-card__item">
          <div class="camera-card__preview">
            <div class="camera-card__preview-image">
              <img
                v-if="item.preview"
                :src="item.preview"
                :alt="item.title"
              />
            </div>
            <sm-icon
              name="Play"
              class="camera-card__play-icon"
            />
          </div>

          <div class="camera-card__content">
            <p class="camera-card__title">{{ item.title }}</p>
            <p
              v-if="item.subtitle"
              class="camera-card__subtitle"
            >
              {{ item.subtitle }}
            </p>
          </div>
        </div>
      </template>
    </SmList>
  </div>
</template>

<script lang="ts" setup>
import SmList from '@/components/ui/SmList/SmList.vue';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/ui/cards/CameraList/style.scss';

// [START] Types and interfaces
interface ICameraItem {
  title: string;
  subtitle: string;
  preview: string;
}

type List = ICameraItem[] | [];

interface IProps {
  list: List;
}
// [END] Types and interfaces

// [START] Props
const props = defineProps<IProps>();
// [END] Props
</script>
