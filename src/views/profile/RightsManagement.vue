<template>
  <sm-loader v-if="isLoadingPage" />
  <template v-else>
    <sm-breadcrumbs :items="breadcrumbs" />
    <section class="rights-management">
      <sm-page-header :title="t('rights_title')" />
      <div class="rights-management__text">
        <p>
          {{ t('rights_management_hint') }}
        </p>
      </div>
      <div class="rights-management__content">
        <ul class="cards-list">
          <li class="cards-list__item">
            <card-button
              :text="t('add_user')"
              @click="handleAddUser"
            />
          </li>
          <li
            class="cards-list__item"
            v-for="item in guestMobileUsersListProcessed"
            :key="item.ID"
          >
            <sm-user-card
              :item="item"
              @checkCard="handleCheckUser"
            />
          </li>
        </ul>
      </div>

      <the-popup
        :show="showCheckedUsersMessage"
        class="profile-idents-popup"
        @close="handleCloseCheckedUsersMessage"
      >
        <p class="profile-idents-popup__content">
          {{ checkedUsersCountMessage }}
        </p>

        <SmTextButton
          type="error"
          :loading="isLoadingDeleteUsersButton"
          @click="handleDeleteUsers"
        >{{ t('remove_rights') }}</SmTextButton>
      </the-popup>
    </section>
  </template>
</template>
<i18n src="@/views/profile/messages.json"></i18n>
<script lang="ts" setup>
import '@/views/profile/style.scss';
import { INotificationsPlugin } from '@/plugins/notificationsPlugin/@types';

import { RouteRecordRaw } from 'vue-router';
import { useStore } from 'vuex';
import { router } from '@/router';
import { useUser } from '@/composables/useUser';
import { useI18n } from 'vue-i18n';

import { ref, computed, watch, inject } from 'vue';

const { createPush } = inject('notifications-plugin') as INotificationsPlugin;

import SmBreadcrumbs from '@/components/ui/SmBreadcrumbs/SmBreadcrumbs.vue';
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmUserCard from '@/components/common/SmUserCard/SmUserCard.vue';
import CardButton from '@/components/ui/buttons/CardButton/CardButton.vue';
import ThePopup from '@/components/ui/ThePopup/ThePopup.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';

const { getGuestMobileUsers, deleteGuestMobileUser } = useUser();
const { t } = useI18n();

// [START] Types and interfaces
type Id = string;
type IsChecked = boolean;

interface IBreadcrumbsItem {
  text: string;
  route?: RouteRecordRaw;
}

interface IUser {
  ID: Id;
  Phone: string;
  Name: string;
}

interface IUserProcessed extends IUser {
  isChecked: IsChecked;
}

type IUserListProcessed = IUserProcessed[] | [];
// [END] Types and interfaces

// [START] Variables
const store = useStore();
const breadcrumbs = ref<IBreadcrumbsItem[]>([
  {
    text: t('breadcrumbs.profile'),
    route: { name: 'Profile' } as RouteRecordRaw,
  },
  {
    text: t('breadcrumbs.rights_management'),
  },
]);
const isLoadingPage = ref<boolean>(false);
const guestMobileUsersListProcessed = ref<IUserListProcessed>([]);
const showCheckedUsersMessage = ref<boolean>(false);
const checkedUsersCount = ref<number>(0);
const isLoadingDeleteUsersButton = ref<boolean>(false);
// [END] Variables

// [START] Computed
const guestMobileUsersList = computed(() => {
  return store.getters['user/getGuestMobileUsersList'];
});

const checkedUsersCountMessage = computed(() => {
  return `${t('selected')}: ${checkedUsersCount.value}`;
});
// [END] Computed

// [START] Watch
watch(guestMobileUsersList, () => {
  guestMobileUsersListProcessed.value = guestMobileUsersList.value.map(
    (item: IUser) => {
      return {
        ...item,
        isChecked: false,
      };
    },
  );
});
// [END] Watch

// [START] Methods
const onGetGuestMobileUsers = async () => {
  try {
    isLoadingPage.value = true;
    await getGuestMobileUsers();
  } finally {
    isLoadingPage.value = false;
  }
};

onGetGuestMobileUsers();

const handleCheckUser = (checkItem: { value: boolean; id: any }): void => {
  guestMobileUsersListProcessed.value = guestMobileUsersListProcessed.value.map(
    (item: IUserProcessed) => {
      if (item.ID !== checkItem.id) return item;
      return {
        ...item,
        isChecked: checkItem.value,
      };
    },
  );

  const checkedItems = guestMobileUsersListProcessed.value.filter(
    (item) => item.isChecked,
  ).length;

  if (checkedItems === 0) {
    showCheckedUsersMessage.value = false;
    return;
  }

  checkedUsersCount.value = checkedItems;
  showCheckedUsersMessage.value = true;
};

const handleCloseCheckedUsersMessage = (): void => {
  showCheckedUsersMessage.value = false;
};

const handleDeleteUsers = async () => {
  try {
    isLoadingDeleteUsersButton.value = true;

    const Ids = guestMobileUsersListProcessed.value
      .filter((item) => item.isChecked)
      .map((item) => item.ID);

    const result = await deleteGuestMobileUser({ Ids });

    const { isSucceed } = result;

    if (isSucceed) {
      createPush({
        type: 'error',
        message: t('deleted_rights_users'),
        duration: 1500,
      });

      setTimeout(() => {
        getGuestMobileUsers();
      }, 1600);
    }
  } catch (error) {
    createPush({
      type: 'error',
      message: t('error'),
      duration: 3000,
    });
  } finally {
    showCheckedUsersMessage.value = false;
    isLoadingDeleteUsersButton.value = false;
  }
};

const handleAddUser = (): void => {
  router.push({ name: 'NewUser' });
};
// [END] Methods
</script>
