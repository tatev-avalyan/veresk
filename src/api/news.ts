import { INewsInfoFull } from "@/@types/api/news";
import { http } from "@/plugins/axios";

const endPoint = '/news'

/**
 * Возвращает содержимое новости с указанным id
 * 
 * @param {number} id ID новости
 * @returns {Promise<INewsInfoFull>}
 */
const content = (id: number): Promise<INewsInfoFull> => {
  return http.get(`${endPoint}/Content`, {
    params: { id }
  })
}

/**
 * Возвращает изображение для новости с указанным id
 * 
 * @param {number} id ID изображения
 * @returns {Promise<Blob>}
 */
const image = (id: number): Promise<Blob> => {
  return http.get(`${endPoint}/Image`, {
    params: { id },
    responseType: 'blob'
  })
}

/**
 * Возвращает файл с указанным id
 * 
 * @param {number} id ID файла
 * @returns {Promise<Blob>}
 */
// const file = (id: number): Promise<AxiosResponse<Blob>> => {
const file = (id: number): Promise<Blob> => {
  return http.get(`${endPoint}/File`, {
    params: { id },
    responseType: 'blob'
  })
}

export default {
  content,
  image,
  file
}