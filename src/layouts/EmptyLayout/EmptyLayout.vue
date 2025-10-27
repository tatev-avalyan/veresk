<template>
  <div class="layout--empty" ref="layout">
    <main class="empty" ref="main">
      <div class="empty__container">
        <slot />
      </div>
    </main>
  </div>
</template>

<script lang="ts" setup>
import '@/layouts/EmptyLayout/style.scss';
</script>
