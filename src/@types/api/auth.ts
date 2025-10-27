import { AxiosResponse } from 'axios';
import { ICommonResult } from '@/@types/api/common';

export type Phone = string;
type Password = string;
type Code = string;
type FIO = string;

// [START] Payload and params data

// Login
export interface ILoginPayload {
  Phone: Phone;
  Password: Password;
  MasterPassword?: Password;
}

export interface ILoginByTokenPayload {
  token: string;
}

export interface ILoginDispatcherPayload {
  Login: string;
  Password: Password;
  DeviceUid: string;
}

//Register
export interface ISendCheckCodeFlashCallPayload {
  Phone: Phone;
  DontCheck: boolean;
}

export interface ISendCheckCodePayload {
  Phone: Phone;
  DontCheck: boolean;
}

export interface ICheckAccessCodePayload {
  Phone: Phone;
  Code: Code;
}

export interface IRegisterByPhonePayload {
  FIO: FIO;
  Phone: Phone;
  Password: Password;
  Code: Code;
  Birthday: string;
}

export interface IRequestAccessCode {
  phone: Phone
}
// [END] Payload and params data

// [START] Response data
export interface IAccountInfo {
  id: number;
  Ident: string;
  AccountTypeName: string;
  FIO: FIO;
  Address: string;
  Street: string;
  HouseNum: string;
  Housing: string;
  HouseId: number;
  FlatId: number;
  Flat: string;
  FlatPurpose: string;
  Company: string;
  MetersStartDay: number;
  MetersEndDay: number;
  MetersAccessFlag: boolean;
  MetersPeriodStartIsCurrent: boolean;
  MetersPeriodEndIsCurrent: boolean;
  AllowPassRequestCreation: boolean;
  DenyRequestCreation: boolean;
  DenyRequestCreationMessage: boolean;
  HouseCantCreateRequests: boolean;
  HideOnPaymentsPage: boolean;
  HideOnBillsPage: boolean;
  HideOnRequestsPage: boolean;
  HideOnMetersPage: boolean;
}

export interface ISpecialAccountInfo {
  ID: number;
  Address: string;
  CadastralNum: string;
  HouseId: number;
  Street: string;
  HouseNum: string;
  Housing: string;
  Flat: string;
  FlatPurpose: string;
  FlatId: number;
}

export interface IPremiseIntercomInfo {
  Domain: string;
  Login: string;
  Password: Password;
  HouseAddress: string;
  PremiseNumber: string;
  CameraUrl: string;
  InteractiveAccessObjectId: number;
}

export interface ILoginResult {
  login?: string;
  isDispatcher?: boolean;
  email: string;
  phone?: Phone;
  fio: FIO;
  birthday?: string;
  acx?: string;
  companyPhone?: string;
  accessOSS?: boolean;
  onlyElectronicBills?: boolean;
  accounts?: IAccountInfo[];
  SpecialAccounts?: ISpecialAccountInfo[];
  PremisesIntercoms?: IPremiseIntercomInfo[];
}

export interface ILoginDispatcherResult {
  userCompanyId: number;
  userCompanyName: string;
  RightCloseRequest: boolean;
  RightPerformRequest: boolean;
  RightCreateRequest: boolean;
  RightChangeDeadline: boolean;
  RightMonitoring: boolean;
  RightRemoveFiles: boolean;
  RightChangeRequestType: boolean;
  RightLockRequest: boolean;
  RightHideAndSeeHiddenMessages: boolean;
  RightCreatePhonogram: boolean;
  RightCreateTask: boolean;
  RightCreateDocument: boolean;
  RightCreateDebtCase: boolean;
  RightAddMeterValue: boolean;
  RequestNumberPrefix: string;
  CompanyName: string;
  TimeToControlPerformRequests: number;
  IsNeedCommnentOnCompleteRequest: boolean;
  IsCanCreateRequestsWithPastDate: boolean;
  RequestColorNew: string;
  RequestColorActive: string;
  RequestColorLate: string;
  RequestColorPerformed: string;
  RequestColorDalayed: string;
  RequestColorCancelled: string;
  RequestColorClosed: string;
  AlwaysPostHiddenMessage: boolean;
  VisibilitySignature: string;
  ExternalCallDialogText: string;
  DisableEntranceAutofill: boolean;
  VoipChooseUserOnLogin: boolean;
  HideAdditionalTabsForRequest: boolean;
  ShowPassRequestsOnly: boolean;
  DefaultRequestSource: number;
  ShowMaterialsForNewRequest: boolean;
  ShowPriorityForNewRequest: boolean;
  ShowDesiredTimeForNewRequest: boolean;
  RollUpHouseAndPreviousRequestInfo: boolean;
  HidePersonalData: boolean;
  IsEnableIssuePassesFunction: boolean;
  AddHours: number;
}

export interface ICheckAccessCodeResult {
  IsCorrect: boolean;
}
// [END] Response data

// [START] Methods

// Login
export interface ILogin {
  (payload: ILoginPayload): Promise<ILoginResult>;
}

export interface ILoginByToken {
  (payload: ILoginByTokenPayload): Promise<AxiosResponse<ILoginResult>>;
}

export interface ILoginDispatcher {
  (payload: ILoginDispatcherPayload): Promise<
    AxiosResponse<ILoginDispatcherResult>
  >;
}

// Register
export interface ISendCheckCodeFlashCall {
  (payload: ISendCheckCodeFlashCallPayload): Promise<
    AxiosResponse<ICommonResult>
  >;
}

export interface ISendCheckCode {
  (payload: ISendCheckCodePayload): Promise<AxiosResponse<ICommonResult>>;
}

export interface ICheckAccessCode {
  (payload: ICheckAccessCodePayload): Promise<
    AxiosResponse<ICheckAccessCodeResult>
  >;
}

export interface IRegisterByPhone {
  (payload: IRegisterByPhonePayload): Promise<AxiosResponse<ICommonResult>>;
}
// [END] Methods
