<template>
  <ol
    v-if="breadcrumbs.length"
    class="breadcrumbs"
  >
    <li
      v-for="(breadcrumb, index) in breadcrumbs"
      :key="index"
      class="breadcrumbs__item"
    >
      <router-link
        :to="breadcrumb?.route || ''"
        :class="{ 'breadcrumbs__link--disabled': !('route' in breadcrumb) }"
        class="breadcrumbs__link"
        exact
      >{{ breadcrumb.text }}</router-link>
      <sm-icon
        class="breadcrumbs__icon"
        v-if="index !== breadcrumbs.length - 1"
        name="ChevronRight"
        size="24"
      />
    </li>
  </ol>
</template>

<script lang="ts" setup>
import type { IBreadcrumbItem } from '@/@types/components/ui/breadcrumbs';
import '@/components/ui/TheBreadcrumbs/style.scss';
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

defineProps<{
  breadcrumbs: IBreadcrumbItem[];
}>();
</script>
