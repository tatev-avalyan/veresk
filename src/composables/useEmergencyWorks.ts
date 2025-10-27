// Modules
import { inject, ref, computed } from "vue";
import i18n from '@/plugins/i18n';

// Composables
import { useStore } from 'vuex';

// Types
import { IEmergencyWorkInfo } from '@/@types/api/emergencyWorks';
import { IAccountInfo } from '@/@types/api/user';

export function useEmergencyWorks() {
  const store = useStore();
  const dayjs: any = inject('dayjs');
  const i18nInstance = i18n.global;

  const accounts = ref<IAccountInfo[]>([]);

  const timezone = computed((): number => (
    new Date().getTimezoneOffset() / 60
  ));

  const formatDate = (date: string): string => (
    dayjs(date, 'YYYY-MM-DDTHH:mm:ss')
      .subtract(timezone.value, 'hour')
      .format('DD.MM.YYYY HH:mm')
  );

  const fetchUsersInfo = async () => {
    const result = await store.dispatch('user/getUserInfo');
    accounts.value = await result.Accounts;
  }

  const fetchEmergencyWorksList = async () => {
    return fetchUsersInfo()
      .then(async () => {
        const result: IEmergencyWorkInfo[] = await store.dispatch('emergencyWorks/getList', true);
        
        return result
          .map((work) => {
            const addresses = accounts.value
              .filter((account) => (
                work.AccountIds.includes(account.Id)
              ))
              .map((account) => account.Address);
            
            const dateStart = formatDate(work.DateStart);
            const dateEnd = formatDate(work.DateEnd);

            const completedText = i18nInstance.t('emergency_works.completed_text', addresses.length) +
              i18nInstance.t('emergency_works.completed_text_2', [addresses.join(', '), dateStart, dateEnd]);

            return {
              ...work,
              completedText,
              formatedDateStart: dateStart,
              formatedDateEnd: dateEnd,
            }
          });
        });
  }

  return {
    fetchEmergencyWorksList,
  }
}