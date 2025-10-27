<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Попапы</h2>
    <div class="others__content">
      <div class="others__column">
        <SmButton
          type="primary"
          size="small"
          @click="showPopup = true"
        >
          Показать попап
        </SmButton>
      </div>
    </div>

    <TestPopup
      v-model="showPopup"
      :count="1"
    ></TestPopup>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import TestPopup from '@/components/TestPopup/TestPopup.vue'
import SmButton from '@/components/ui/buttons/SmButton/SmButton.vue'

const showPopup = ref<boolean>(false)
</script>