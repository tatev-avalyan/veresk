import { ActionContext } from 'vuex';
import { getLogo, getDescriptionImage } from '@/api/additionalServices';
import { LogoId, DescriptionImageId } from '@/@types/api/additionalServices';

interface Actions {
  fetchLogo(context: ActionContext<null, null>, id: LogoId): Promise<void>;
  fetchDescriptionImage(context: ActionContext<null, null>, id: DescriptionImageId): Promise<void>;
}

const actions: Actions = {
  async fetchLogo(context, id: LogoId): Promise<void> {
    try {
      const response = await getLogo(id);
      return response;
    } catch (error) {
      throw error;
    }
  },

  async fetchDescriptionImage(context, id: DescriptionImageId): Promise<void> {
    try {
      const response = await getDescriptionImage(id);
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default {
  actions
};