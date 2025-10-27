<template>
  <footer class="footer">
    <div class="footer__wrapper">
      <div class="footer__content">
        <sm-main-menu class="footer__menu" />

        <div class="footer__apps">
          <p class="footer__apps-text">
            {{ t('apps_text') }}
          </p>

          <ul class="footer__apps-list">
            <li
              v-for="(item, i) in appsList"
              :key="`app-item-${i}`"
              class="footer__apps-item"
            >
              <a
                :href="item.href"
                target="_blank"
                class="footer__apps-link"
              >
                <sm-icon
                  :name="item.icon"
                  :title="item.name"
                  class="footer__app-icon"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer__content">
        <p class="footer__powered-by">
          {{ t('powered_by') }}
          <a href="https://sm-center.ru">
            sm-center.ru
          </a>
          <br /><br />
          {{ t('copyright') }}
        </p>
      </div>
    </div>
  </footer>
</template>

<i18n src="@/layouts/SmFooter/messages.json"></i18n>
<script lang="ts" setup>
import '@/layouts/SmFooter/style.scss'
import { useConfig } from '@/composables/config'
import { useI18n } from 'vue-i18n'
import SmMainMenu from '@/components/common/SmMainMenu/SmMainMenu.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'

const { getAppsLinks } = useConfig()

const appsList = getAppsLinks()

const { t } = useI18n()
</script>