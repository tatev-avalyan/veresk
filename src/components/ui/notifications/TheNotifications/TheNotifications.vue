<template>
  <transition-group
    name="notifications"
    tag="div"
    class="notifications"
  >
    <template v-if="pushes.length">
      <ThePush
        v-for="item in pushes"
        :key="`notification-${item.id}`"
        :id="item.id"
        :type="item.type"
        :message="item.message"
        :footer="item.footer"
        :show-close="item.showClose"
        :duration="item.duration"
        @close="removePush(item.id)"
      >
        <template v-if="item.slots?.footer" #footer>
          <component :is="item.slots.footer"></component>
        </template>
      </ThePush>
    </template>

    <template v-if="snackbars.length">
      <TheSnackbar
        v-for="item in snackbars"
        :key="`snackbar-${item.id}`"
        :id="item.id"
        :message="item.message"
        :duration="item.duration"
        :vertical="item.vertical"
        :action="item.action"
        :show-close="item.showClose"
        @close="removeSnackbar(item.id)"
      ></TheSnackbar>
    </template>
  </transition-group>
</template>

<script lang="ts" setup>
import { INotificationsPlugin } from '@/plugins/notifications/@types'
import '@/components/ui/notifications/TheNotifications/style.scss'

import { inject } from 'vue'

import ThePush from '@/components/ui/notifications/ThePush/ThePush.vue'
import TheSnackbar from '@/components/ui/notifications/TheSnackbar/TheSnackbar.vue'
// import TheNotification from '@/plugins/notificationsPlugin/components/TheNotification.vue'
// import notifications from '@/plugins/notifications'

const { 
  pushes, 
  snackbars,
  removePush,
  removeSnackbar
} = inject('notifications-plugin') as INotificationsPlugin
</script>