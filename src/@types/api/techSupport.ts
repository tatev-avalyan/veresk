import { ICommonResult } from "@/@types/api/common";

// Types

export type DeviceId = string | null;
export type DeviceInfo = string;
export type UpdateKey = number | null;

// Interfaces

export interface IGetMessagePayload {
  deviceId?: DeviceId;
  info: DeviceInfo;
  updateKey?: UpdateKey;
}

interface IAddMessagePayload {
  phone: string;
  deviceId: DeviceId;
  text: string;
}

interface IRateAnswerPayload {
  deviceID: DeviceId;
  rate: number;
  comment?: string;
}

interface IAddFilePayload {
  deviceID: DeviceId;
  file: File;
}

export interface IGetFilePayload {
  id: number;
  deviceID: DeviceId;
}

export interface ISupportHelpTreeItem {
  Childrens: ISupportHelpTreeItem[] | null;
  Conclusion: string | null;
  IsConclusion: boolean;
  Name: string;
}

// Response Props
export interface ITechSupportChatMessage {
  ID: number;
  Added: Date;
  AuthorName: string;
  Text: string;
  FileID: number;
  IsSelf: boolean;
}

export interface ITechSupportChatInfo {
  CanRate: boolean;
  UpdateKey: UpdateKey;
  Messages: ITechSupportChatMessage[];
  ShouldStartNewIssue: boolean;
}

export interface IFileInfo {
  id: number;
  name: string;
}

// Methods
export interface IRegisterNewDevice {
  (): Promise<DeviceId>;
}

export interface IGetMessages {
  (payload: IGetMessagePayload): Promise<ITechSupportChatInfo>;
}

export interface IAddMessage {
  (payload: IAddMessagePayload): Promise<ICommonResult>;
}

export interface IRateAnswer {
  (payload: IRateAnswerPayload): Promise<ICommonResult>;
}

export interface IAddFile {
  (payload: FormData): Promise<ICommonResult>;
}

export interface IGetFile {
  (payload: IGetFilePayload): Promise<Blob>;
}

export interface IGetSupportHelpTree {
  (): Promise<ISupportHelpTreeItem[]>;
}
