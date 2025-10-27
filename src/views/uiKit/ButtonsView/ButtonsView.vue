<template>
  <div class="buttons-view">
    <GeneralButtons />
    <br>
    <SegmentedButtons />
    <br>
    <PopupButtons />
    <br>
    <SmallButtons />
    <br>
    <BigButtons />
    <br>
    <RoudedButtons />
    <br>
    <TextButtons />
    <br>
    <ChipButtons />
  </div>
</template>

<script lang="ts" setup>
import '@/views/uiKit/ButtonsView/style.scss'

import GeneralButtons from '@/views/uiKit/ButtonsView/modules/GeneralButtons.vue'
import SegmentedButtons from '@/views/uiKit/ButtonsView/modules/SegmentedButtons.vue'
import PopupButtons from '@/views/uiKit/ButtonsView/modules/PopupButtons.vue'
import SmallButtons from '@/views/uiKit/ButtonsView/modules/SmallButtons.vue'
import BigButtons from '@/views/uiKit/ButtonsView/modules/BigButtons.vue'
import RoudedButtons from '@/views/uiKit/ButtonsView/modules/RoundedButtons.vue'
import TextButtons from '@/views/uiKit/ButtonsView/modules/TextButtons.vue'
import ChipButtons from '@/views/uiKit/ButtonsView/modules/ChipButtons.vue'
</script>