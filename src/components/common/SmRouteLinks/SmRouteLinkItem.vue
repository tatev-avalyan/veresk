<template>
  <router-link
    :to="props.route"
    class="route-link"
  >
    <div class="route-link__icon-wrapper">
      <sm-icon
        :name="props.icon"
        class="route-link__icon"
      />
    </div>
    <div class="route-link__title">{{ props.title }}</div>
  </router-link>
</template>

<script lang="ts" setup>
import { RouteRecordRaw } from 'vue-router';

import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

import '@/components/common/SmRouteLinks/style.scss';

// [START] Types and interfaces
interface IProps {
  icon: string;
  title: string;
  route: RouteRecordRaw;
}
// [END] Types and interfaces

// [START] Props
const props = withDefaults(defineProps<IProps>(), {
  icon: '',
  title: '',
  route: Object,
});
// [END] Props
</script>
