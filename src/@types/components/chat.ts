import { TagType } from "@/@types/components/ui/tags";

type RequestNumber = string | number;
type Value = string | number;
type ChatMessages = IMessage[] | [];
type ChatFiles = IFileInfo[] | [];

export interface IMessage {
  date: string;
  isUser: boolean;
  fileId: number;
  text: string;
  fileSize?: string;
  fileName?: string;
  isHidden?: boolean;
}

export interface IMessagesGroup {
  date: string;
  messages: IMessage[];
}

interface IOperator {
  name?: string;
  subtitle?: string;
  avatarPath?: string;
}

export interface IDetailRequestInfo {
  name: string
  value?: Value
}

export interface IStatus {
  status?: string;
  statusType?: TagType;
}

export interface IHeaderProps extends IStatus {
  date?: string;
  requestChat?: boolean;
  operator?: IOperator;
  requestNumber?: RequestNumber;
  string?: string;
  detailInfo?: IDetailRequestInfo[];
}

export interface IFormProps {
  requestChat?: boolean;
  requestId?: number;
}

export interface IChat extends IFormProps {
  header?: IHeaderProps;
  messages: ChatMessages;
  files?: ChatFiles;
  isReaded?: boolean;
  isLoading?: boolean;
  allowWriting?: boolean;
}

export interface IFileInfo {
  id: number;
  name: string;
  size: number;
}

export interface IChatFormProps {
  requestChat?: boolean;
  requestId?: number;
  isUpdating?: boolean;
  maxSizeMb?: number,
}
