<template>
  <sm-loader v-if="isLoading" />
  <section
    v-else
    class="profile"
  >
    <sm-page-header :title="userName" />

    <div class="profile-settings">
      <h2 class="page-block__title">{{ t('profile_title') }}</h2>
      <sm-route-links :items="routeLinks" />
    </div>

    <div class="profile-idents">
      <h2 class="page-block__title">{{ t('personal_accounts') }}</h2>

      <div class="profile-idents__content">
        <sm-select
          v-model="searchAddressValue"
          :options="accountsAddressList"
          :label="t('personal_accounts_address')"
          search
          class="profile-idents__search"
        />

        <sm-accounts-list
          :list="filteredAccounts"
          :filter="searchAddressValue"
        />
      </div>
    </div>
  </section>
</template>

<i18n src="@/views/profile/messages.json"></i18n>

<script lang="ts" setup>
// Modules
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';

// Composables
// import { useAccounts } from '@/composables/accounts'

// Components
import SmPageHeader from '@/components/common/SmPageHeader/SmPageHeader.vue';
import SmRouteLinks from '@/components/common/SmRouteLinks/SmRouteLinks.vue';
import SmSelect from '@/components/ui/form/SmSelect/SmSelect.vue';
import SmLoader from '@/components/ui/SmLoader/SmLoader.vue';
import SmAccountsList from '@/components/common/SmAccountsList/SmAccountsList.vue'

// Types
import { IAccountsListItem } from '@/@types/components/payment';
import { IAccountsListItemProcessed } from '@/@types/components/accountList';
import { IAccountingInfo } from '@/@types/api/accounting';
import { RouteRecordRaw } from 'vue-router';

// Styles
import '@/views/profile/style.scss';

// Composables
const { t } = useI18n();
const store = useStore();

// [START] Types and interfaces
interface IRouteLinkItem {
  icon: string;
  title: string;
  route: RouteRecordRaw;
}
// [END] Types and interfaces

// [START] Variables
const routeLinks: IRouteLinkItem[] = [
  {
    icon: 'user',
    title: t('breadcrumbs.personal_info'),
    route: { name: 'PersonalInfo' } as RouteRecordRaw,
  },
  {
    icon: 'gear',
    title: t('breadcrumbs.settings'),
    route: { name: 'Settings' } as RouteRecordRaw,
  },
  {
    icon: 'key',
    title: t('breadcrumbs.rights_management'),
    route: { name: 'RightsManagement' } as RouteRecordRaw,
  },
];
const searchAddressValue = ref<string>('');
const isLoading = ref(false);
// [END] Variables

// [START] Computed
const accounts = computed(
  (): IAccountsListItem[] => {
    const accountsList = store.state.accounting.info?.Data || [];

    const result = accountsList
      .filter((account: IAccountingInfo) => !account.IsClosed)
      .map((account: IAccountingInfo) => {
        return {
          id: account.AccountID,
          title: account.Address,
          ident: account.Ident,
          date: account.DebtActualDate,
          address: account.Address,
          organization: account.CompanyName,
          cost: account.Sum,
          sumFine: account.SumFine,
          isChecked: false,
          value: account.Ident,
          subtitle: `${account.Ident} (${account.AccountType})`,
        };
      });

    return result;
  }
);

const accountsAddressList = computed(() => {
  // return store.getters['profile/getAccountingInfoAddress'];
  return accounts.value
    .filter((item) => item.address)
    .map((item) => {
      const { address, value } = item;

      return {
        title: address,
        value,
      };
    }).filter((x, i, self) => {
      return self.findIndex((t) => t.title == x.title) === i;
    });
  // .filter((account) => {
  //   return !this.getAccountSettings(account.AccountID).HideOnMetersPage;
  // })
});

const filteredAccounts = computed((): IAccountsListItemProcessed[] => {
  let filteredAccounts = accounts.value;

  if (searchAddressValue.value) {
    filteredAccounts = filteredAccounts.filter(
      (account) => account.ident === searchAddressValue.value,
    );
  }

  return filteredAccounts;
});

const user = computed(() => {
  return store.getters['user/getUser'];
});

const userName = computed(() => {
  return user.value?.fio
    ? user.value.fio.split(' ').slice(0, 2).reverse().join(' ')
    : '';
});
// [END] Computed

// [START] Methods
const fetchAccountingInfo = async () => {
  try {
    await store.dispatch('accounting/fetchInfo');
  } catch (error) {
    throw Error(`Ошибка получения списка лицевых счетов: ${error}`);
  }
}

const initPage = async () => {
  fetchAccountingInfo();
}
// [END] Methods


// Created
initPage();
</script>
