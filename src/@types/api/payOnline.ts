export interface IPaymentSystem {
  name: string;
  displayName: string;
}

export interface IGetPayLinkPayload {
  accountID?: number | null;
  Sum: number;
  SumFine: number;
  Services?: number[];
  PaidRequestId?: number;
  PaymentSystem: IPaymentSystem['name'] | null;
  AllowCardSaving: boolean;
  PayAll: boolean;
  BonusAmount?: number;
  PayInsurance: boolean;
  FailUrl: string;
  SuccessUrl: string;
}

export interface IGetPayLinkResponse {
  payLink: string;
}

export interface IGetPaymentParametersPayload {
  PayAll: boolean;
  AccountID?: number;
  PaymentSystem: IPaymentSystem['name'] | null;
}

export interface IGetPaymentParametersResponse {
  CanSaveCard: boolean;
}
