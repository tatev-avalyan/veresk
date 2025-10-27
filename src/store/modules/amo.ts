import { ActionContext } from 'vuex';
import { createAmoDeal } from '@/api/amo';
import { IAmo } from '@/@types/api/amo';

interface Actions {
  createAmoDeal(context: ActionContext<null, null>, payload: IAmo): Promise<void>;
}

const actions: Actions = {
  async createAmoDeal(context, payload): Promise<void> {
    try {
      const response = await createAmoDeal(payload);
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default {
  actions
};