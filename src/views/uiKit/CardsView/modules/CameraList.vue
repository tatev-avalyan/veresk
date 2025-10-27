<template>
  <h3 class="uikit__prop">Камеры</h3>
  <p class="uikit__prop">Расположение: <code>@/components/ui/cards/CameraList</code></p>  
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <CameraList :list="[
      {
        title: '_Название_',
        subtitle: '_Подзаголовок_',
        preview: '_Путь до превью_'
      }
    ]" />
  ` }}</pre>

  <CameraList :list="list" />
</template>

<script lang="ts" setup>
import { ICameraItem } from '../types'

import CameraList from '@/components/ui/cards/CameraList/CameraList.vue'

const list: ICameraItem[] = [
  {
    title: 'Панорама двора',
    subtitle: 'Северный вход',
    preview: '/images/camera-preview.png'
  },
  {
    title: 'Панорама заднего двора',
    subtitle: 'Черный вход',
    preview: '/images/camera-preview.png'
  },
]
</script>