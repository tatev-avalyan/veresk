import { IGetPersonalDataPolicy } from '@/@types/api/public';
import { http } from '@/plugins/axios';

const endPoint = '/public';

/**
 * Возвращает текст политики политики оператора в отношении
 * обработки персональных данных для интернет-сайта
 *
 * @param {String} host адрес сайта для отображения политики
 * @returns {Promise<any>}
 */
export const getPersonalDataPolicy: IGetPersonalDataPolicy = async (params) => {
  return await http.get(`${endPoint}/WebPersonalDataPolicy`, { params });
};
