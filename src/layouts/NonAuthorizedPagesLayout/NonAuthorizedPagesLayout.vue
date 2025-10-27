<template>
  <div
    class="layout layout--non-authorized-pages-layout non-authorized-pages-layout"
  >
    <!-- <sm-auth-header mode="registration" hide-actions></sm-auth-header> -->

    <div class="non-authorized-pages-layout__content">
      <slot></slot>
    </div>

    <!-- <sm-footer /> -->
  </div>
</template>

<script lang="ts" setup>
import './style.scss';
// import SmAuthHeader from '@/components/auth/SmAuthHeader/SmAuthHeader.vue';
// import SmFooter from '@/layouts/SmFooter/SmFooter.vue';
</script>
