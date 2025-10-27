import { http } from '@/plugins/axios';
import { LogoId, DescriptionImageId } from '@/@types/api/additionalServices';

const endPoint = 'AdditionalServices';

export const getLogo = (id: LogoId): Promise<any> => {
  return http.get(`/${endPoint}/Logo/${id}`, { responseType: 'blob' });
};

export const getDescriptionImage = (id: DescriptionImageId): Promise<any> => {
  return http.get(`/${endPoint}/DescriptionImage/${id}`, { responseType: 'blob' });
};
