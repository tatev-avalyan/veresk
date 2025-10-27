<template>
  <section class="uikit__section">
    <h2 class="uikit__title">Аккордион</h2>
    <p class="uikit__prop">
      Расположение: <code>/src/components/ui/accordion</code>
    </p>
    <p class="uikit__prop">Использование:</p>
    <pre class="uikit__code">{{ `
      <TheAccordion
        :items="[
          {
            title: 'Сокращенный текст',
            text: 'Развернутый текст',
          }
        ]"
      />
    ` }}</pre>

    <div class="others__content">
      <TheAccordion :items="items" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import { IProps as IAccordionItem } from "@/components/ui/accordion/TheAccordionItem/types";
import "../style.scss";

import { ref } from "vue";

import TheAccordion from "@/components/ui/accordion/TheAccordion/TheAccordion.vue";

const items = ref<IAccordionItem[]>([
  {
    title: "Вопрос почему так?",
    text: "Lorem ipsum dolor sit amet consectetur. Egestas massa viverra urna sapien. Ut sollicitudin augue tristique sagittis ullamcorper. Odio libero malesuada proin vivamus sit nulla ultricies sed volutpat. Elementum amet aliquet adipiscing cras quisque. Consectetur dignissim a venenatis tristique nullam morbi sit at. Tellus fermentum elit.",
  },
]);
</script>
