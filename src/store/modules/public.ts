import { ActionTree } from 'vuex';
import { getPersonalDataPolicy } from '@/api/public';

export default {
  actions: <ActionTree<any, any>>{
    async getPersonalDataPolicy(_, payload): Promise<any> {
      return await getPersonalDataPolicy(payload);
    },
  },
};
