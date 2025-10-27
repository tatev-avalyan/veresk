import { inject } from "vue";

import { useStore } from "vuex";

import { downloadBlob } from "@/utils/download";

import techSupportApi from "@/api/techSupport";
import {
  DeviceId,
  IAddMessage,
  IAddFile,
  IRateAnswer,
  IFileInfo
} from "@/@types/api/techSupport";

export function useTechSupport() {
  const $store = useStore();
  const $cookie: any = inject("cookie");

  // const deviceId = computed(
  //   (): DeviceId => $cookie.getCookie("deviceId") || null
  // ).value;

  // const deviceInfo = computed(
  //   (): DeviceInfo => window.navigator.userAgent
  // ).value;

  // // Fetch

  // const registerNewDevice: IRegisterNewDevice = async () => {
  //   return await techSupportApi.registerNewDevice().then((data) => {
  //     const date = new Date();

  //     $cookie.setCookie("deviceId", data, { expired: date.getDate() + 1 });

  //     return data;
  //   });
  // };

  // const fetchMessages = async (): Promise<ITechSupportChatInfo> => {
  //   const params: Record<PropertyKey, any> = {};

  //   const updateKey: UpdateKey = $store.state.techSupport.updateKey;

  //   if (updateKey) {
  //     params.updateKey = updateKey;
  //   }

  //   if (!deviceId) {
  //     await registerNewDevice();
  //   }
  //   params.deviceId = deviceId;

  //   params.info = deviceInfo;

  //   return await techSupportApi
  //     .getMessages(params as IGetMessagePayload)
  //     .then((data) => {
  //       if (data.UpdateKey) {
  //         $store.dispatch("techSupport/setUpdateKey", data.UpdateKey);
  //       }

  //       return data;
  //     });
  // };

  // const fetchFile = async (fileId: number): Promise<Blob> => {
  //   const params: Record<PropertyKey, any> = {};

  //   params.id = fileId;

  //   if (!deviceId) {
  //     await registerNewDevice();
  //   }
  //   params.deviceId = deviceId;

  //   return await techSupportApi
  //     .getFile(params as IGetFilePayload)
  //     .then((data) => data);
  // };

  // Get

  const getDeviceId = (): DeviceId => $cookie.getCookie("deviceId");

  const getPhone = (): string => $cookie.getCookie("phone");

  // Set

  const setPhone = (phone: string) => {
    const date = new Date();

    $cookie.setCookie("phone", phone, { expired: date.getDate() + 1 });
  };

  // Post

  const sendMessage: IAddMessage = async (params) => {
    return await techSupportApi.addMessage(params).then((data) => data);
  };

  const sendFile: IAddFile = async (params) => {
    return await techSupportApi.addFile(params).then((data) => data);
  };

  const rateAnswer: IRateAnswer = async (params) => {
    return await techSupportApi.rateAnswer(params).then((data) => data);
  };

  // Other
  const downloadFile = (fileInfo: IFileInfo): void => {
    $store.dispatch('techSupport/fetchFile', fileInfo.id)
      .then((blob) => {
        downloadBlob(blob, fileInfo.name);
      });
  };

  return {
    // deviceId,
    // deviceInfo,

    // fetchMessages,
    // fetchFile,
    // registerNewDevice,

    getDeviceId,
    getPhone,
    setPhone,

    sendMessage,
    sendFile,
    rateAnswer,

    downloadFile,
  };
}
