import { AxiosResponse } from 'axios';

// [START] Payload and params data
// [END] Payload and params data

// [START] Response data
export interface IBillInfo {
  ID: number;
  Ident: string;
  Period: string;
  Date: string;
  FileLink: string;
  HasFile: boolean;
  Total: number;
  Accounting: number;
}

export interface IMobilePayment {
  ID: number;
  Ident: string;
  ID_Pay: string;
  Sum: number;
  Status: string;
  Desc: boolean;
  Email: number;
}

export interface IPaymentInfo {
  ID: number;
  Ident: string;
  Date: string;
  Period: string;
  Sum: string;
  Desc: number;
  HasCheck: boolean;
}

export interface IAccountingInfo {
  AccountID: number;
  AccountType: string;
  Ident: string;
  IsClosed: boolean;
  FlatPurpose: string;
  OriginalIdent: string;
  Sum: number;
  SumFine: number;
  Comission: number;
  TotalSum: number;
  Address: string;
  INN: string;
  CompanyName: string;
  DebtActualDate: string;
  InsuranceSum: number;
  PayAllInsuranceSum: number;
  HouseId: number;
  DontShowInsurance: boolean;
  BonusBalance: number;
  HasInsurance: boolean;
  InsurancePeriodStart: string;
  InsurancePeriodEnd: string;
  InsuranceCanBeRefunded: string;
  InsuranceEnabledByUser: string;
  Bills: IBillInfo[];
  MobilePayments: IMobilePayment[];
  Payments: IPaymentInfo[] | [];
  InsurancePayments: IPaymentInfo[];
  PendingPayments: IPaymentInfo[];
}

export interface IAccountingInfoResult {
  CanPayForAllAccounts: boolean;
  Data: IAccountingInfo[];
}
// [END] Response data

// [START] Methods
export interface IGetAccountingInfo {
  (): Promise<IAccountingInfoResult>;
}

// [END] Methods

// [START] Store
export interface IState {
  accountingInfoList: IAccountingInfo[] | [];
  canPayForAllAccounts: boolean | null;
}
// [END] Store
