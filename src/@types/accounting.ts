import { IPaymentInfo, IAccountAccountingInfo, IDownloadPaymentCheckPayload } from '@/@types/api/accounting';

type Info = IAccountAccountingInfo | null;

export interface IIdentsOption {
  title: string;
  value: string;
}

export interface IPaymentsOption {
  insurancePayments: IPaymentInfo[];
  payment: IPaymentInfo[];
  ident: string;
  address: string;
}

export interface IState {
  info: Info;
}

export interface IDownloadPaymentCheckFilePayload extends IDownloadPaymentCheckPayload {
  // Имя файла
  name: string
}