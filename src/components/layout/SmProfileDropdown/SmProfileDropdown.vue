<template>
  <sm-list
    v-show="props.modelValue"
    :list="list"
    class="profile-dropdwn"
  >
    <template #default="{ index, item }">
      <template v-if="index === 0">
        <span class="profile-dropdwn__name">{{ item }}</span>
        <sm-text-button
          type="primary"
          @click="handleToProfile()"
        >{{ t('profile') }}</sm-text-button>
      </template>

      <sm-text-button
        v-else
        type="text"
        @click="handleLogout()"
      >
        {{ t('logout') }}
      </sm-text-button>
    </template>
  </sm-list>
</template>

<i18n src="@/components/layout/SmProfileDropdown/messages.json"></i18n>

<script lang="ts" setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { List } from '@/@types/components/ui/lists';

import SmList from '@/components/ui/SmList/SmList.vue';
import SmTextButton from '@/components/ui/buttons/SmTextButton/SmTextButton.vue';

import '@/components/layout/SmProfileDropdown/style.scss';

// Composable

const store = useStore()
const router = useRouter()
const { t } = useI18n()

// Props

const props = withDefaults(defineProps<{
  modelValue: boolean
}>(), {
  modelValue: false
})

// Emits

const emits = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

// Computed
const userName = computed((): string => {
  let fio = store.getters['user/getUser']?.fio?.split(' ') || '';

  if (fio.length >= 2) return `${fio[1]} ${fio[0][0]}.`;
  if (fio.length === 1) return fio[0];
  return '';
})

const list = computed((): List => ([
  userName.value,
  'Выход'
]))

// Methods

const handleToProfile = () => {
  router.push({ name: 'Profile' });
  emits('update:modelValue', false);
}

const handleLogout = () => {
  store.dispatch('auth/logout');
  emits('update:modelValue', false);
}
</script>