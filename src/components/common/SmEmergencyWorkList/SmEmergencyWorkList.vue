<template>
  <section class="emergency-work-list">
    <div class="emergency-work-list__header">
      <h2 class="emergency-work-list__title">
        {{ t('title') }}
      </h2>
    </div>

    <div class="emergency-work-list__list">
      <article
        v-for="(work, index) in props.items"
        :key="index"
        class="emergency-work"
      >
        <h3 class="emergency-work__title">{{ work.completedText }}</h3>

        <p class="emergency-work__description">{{ work.Description }}</p>
      </article>
    </div>
  </section>
</template>

<i18n src="@/components/common/SmEmergencyWorkList/messages.json"></i18n>

<script
  lang="ts"
  setup
>
// Modules
import { withDefaults } from 'vue';

// Composables
import { useI18n } from 'vue-i18n';

// Types
import { IEmergencyWork } from '@/@types/common';

// Styles
import '@/components/common/SmEmergencyWorkList/style.scss';

// Composable functions

const { t } = useI18n();

// Props

const props = withDefaults(
  defineProps<{
    items: IEmergencyWork[]
  }>(),
  {
    items: () => []
  }
)
</script>