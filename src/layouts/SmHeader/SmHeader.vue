<template>
  <header class="header">
    <div class="header__wrapper">
      <div class="header__content">
        <sm-icon
          name="vereskInverse"
          class="header__logo"
        />
        <sm-main-menu class="header__menu" />

        <div class="header__block">
          <!-- TODO: Фича пока не продумана. Отложили -->
          <!-- <div class="header__notifications">
            <sm-icon
              name="Bell"
              size="24"
              class="header__notifications-icon"
            />
            <sm-badge
              :value="notificationsCount"
              size="middle"
              class="header__notifications-badge"
            />
          </div> -->

          <sm-icon
            name="Operator"
            size="24"
            class="header__chat"
            @click="handleOpenSupportChat"
          />

          <div
            class="header__profile"
            v-click-outside="handleProfileDropdownClickout"
          >
            <div
              class="header__profile-icon-wrap"
              @click="handleToggleDropdown"
            >
              <sm-icon
                name="User"
                size="24"
                class="header__profile-icon"
              />
            </div>

            <sm-profile-dropdown
              v-model="showProfileDropdown"
              class="header__profile-dropdown"
            ></sm-profile-dropdown>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script
  lang="ts"
  setup
>
// Modules
import { ref } from 'vue';

// Composables
import { useRouter } from 'vue-router';

// Components
import SmMainMenu from '@/components/common/SmMainMenu/SmMainMenu.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'
// import SmBadge from '@/components/ui/SmBadge/SmBadge.vue'
import SmProfileDropdown from '@/components/layout/SmProfileDropdown/SmProfileDropdown.vue';

// Styles
import '@/layouts/SmHeader/style.scss'

// [START] Composables
const router = useRouter();

// [START] Variables
// const notificationsCount = ref<number>(6);
const showProfileDropdown = ref<boolean>(false);
// [END] Variables

// [START] Methods
const handleToggleDropdown = () => {
  showProfileDropdown.value = !showProfileDropdown.value
}
const handleProfileDropdownClickout = () => {
  showProfileDropdown.value = false
}
const handleOpenSupportChat = () => {
  // TODO: router.push
  router.push({
    name: 'TechSupport'
  });
}
// [END] Methods
</script>
