import { http } from '@/plugins/axios';
import { IAmo } from '@/@types/api/amo';

/**
 * Метод создает сделку а AMO-CRM
 */
const endPoint = 'Amo';

export const createAmoDeal = (payload: IAmo): Promise<any> => {
  return http.post(`/${endPoint}/Send`, payload);
};