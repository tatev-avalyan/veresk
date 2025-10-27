import { AxiosResponse } from "axios";
import { http } from "@/plugins/axios";
import { ICommonResult } from "@/@types/api/common";

const endPoint = '/Announcements'

/**
 * Метод, который устанавливает что объявление прочитано
 * 
 * @param {number} id  ID объявления
 * @returns {Promise<AxiosResponse<ICommonResult>>}
 */
const setReadedFlag = (id: number): Promise<AxiosResponse<ICommonResult>> => {
  return http.post(`${endPoint}/SetReadedFlag`, id)
}

export default {
  setReadedFlag
}