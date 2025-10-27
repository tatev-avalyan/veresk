<template>
  <div class="forms">
    <CheckboxModule />

    <RadiobuttonsModule />

    <InputModule />

    <SwitcherModule />

    <SelectModule/>

    <DatepickerModule />
  </div>
</template>

<script lang="ts" setup>
import CheckboxModule from '@/views/uiKit/FormsView/modules/CheckboxModule.vue'
import RadiobuttonsModule from '@/views/uiKit/FormsView/modules/RadiobuttonsModule.vue';
import InputModule from '@/views/uiKit/FormsView/modules/InputModule.vue'
import SwitcherModule from '@/views/uiKit/FormsView/modules/SwitcherModule.vue';
import DatepickerModule from "@/views/uiKit/FormsView/modules/DatepickerModule.vue";
import SelectModule from './modules/SelectModule.vue'
</script>