export type BonusBalance = boolean;
export type InJPG = 0 | 1;

export interface IAccountingInfo {
  AccountID: number;
  // Тип лицевого счета текстом для отображения пользователю
  AccountType: string;
  Ident: string;
  // Признак закрытия лс
  IsClosed: boolean;
  // Назначение помещения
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
  // Сумма страховки помещения лицевого
  InsuranceSum: number;
  // Сумма страховки при оплате по всем лицевым.
  // Если несколько лицевых на одно помещение, сумма будет только у одного лицевого
  // Используется для подсчета суммы страховки за все подключенные лицевые счета.
  PayAllInsuranceSum: number;
  HouseId?: number;
  DontShowInsurance: boolean;
  BonusBalance: number;

  // true, если есть страховка
  HasInsurance: boolean;
  // Начало периода действия страхивки
  InsurancePeriodStart: string;
  // Окончание периода действия страхивки
  InsurancePeriodEnd: string;
  // true, если страховка может быть отменена
  InsuranceCanBeRefunded: boolean;
  // true, если пользователь при оплате включил страховку
  InsuranceEnabledByUser: boolean;

  Bills: IBillInfo[];
  MobilePayments: IMobilePayment;
  Payments: IPaymentInfo;
  // Платежи по страховке
  InsurancePayments: IPaymentInfo;
  // Оплаты, не обработанные УО
  PendingPayments: IPaymentInfo;
  CustomAccountTypeName: string | null;
}
interface IBillInfo {
  ID: number;
  Ident: string;
  Period: string;
  Date: string;
  FileLink: string;
  HasFile: boolean;
  Total: number;
  // начислено (без пеней и долга)
  Accounting: number;
}
interface IMobilePayment {
  ID: number;
  Ident: string;
  ID_Pay: string;
  Date: string;
  Sum: number;
  Status: string;
  Desc: string;
  Email: string;
}
export interface IPaymentInfo {
  ID: number;
  Ident: string;
  Date: string;
  Period: string;
  Sum: number;
  HasCheck: boolean;
  PaymentType: string;
}

export interface IAccountAccountingInfo {
  CanPayForAllAccounts: boolean;
  Data: IAccountingInfo[];
}

export interface IBonusCashFlow {
  // дата/время
  Moment: string;
  // сумма бонусов
  Amount: number;
  // описание
  Description: string;
}
export interface ISumWithComission {
  // сумма с комиссией
  TotalSum: number;
  // комиссия
  Comission: number;
  // скрыть информацию о комиссии (если true)
  HideComissionInfo: boolean;
  // пояснение пользователю по комиссии. Должно отображаться если сервер возвращает текст, даже если HideComissionInfo=true
  ComissionInfoMessage: string;
}

export interface IDownloadPaymentCheckPayload {
  // ИД оплаты
  id: number;
  // 1 или 0, если передан inJpg=1, то файл возвращается в Jpeg-файле вместо Pdf
  inJPG: InJPG;
  // Тип оплаты
  paymentType: 'Payments' | 'PaymentInfo' | 'PaymentAccounts';
}
export interface IRequestBonusInfo {
  // Количество бонусов, которые могут быть списаны
  BonusAmount: number;
}

export interface ISumWithComission {
  TotalSum: number;
  Comission: number;
  HideComissionInfo: boolean;
  ComissionInfoMessage: string;
}

export interface IGetSumWithComissionPayload {
  sum: number;
}

export interface IGetSumWithComissionResponse {
  TotalSum: number;
  Comission: number;
  HideComissionInfo: boolean;
  ComissionInfoMessage: string;
}
