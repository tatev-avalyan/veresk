import { AxiosResponse } from 'axios';
import { ICommonResult, INamedValue } from '@/@types/api/common';

type Id = string;
type Phone = string;
type GuestUserName = string;
type AccountIds = Array<number>;
type Password = string;
type FIO = string;

// [START] Payload and params data
export interface IUpdateProfilePayload {
  fio?: string;
  email?: string | null;
  phone?: Phone;
  onlyElectronicBills?: boolean;
  hideDisabledMeters?: boolean;
}

export interface IDeleteAccountByIdentPayload {
  ident: string;
}

export interface IAddGuestMobileUserPayload {
  phone?: Phone;
  name: GuestUserName;
  accessToMeters?: boolean;
  accessToRequests?: boolean;
  accessToPayments?: boolean;
  accountIds?: AccountIds;
  houseWebCams?: Array<number>;
}

export interface IDeleteGuestMobileUserPayload {
  Ids: AccountIds;
}

export interface IAddAccountByIdentPayload {
  Ident: string;
  Confirm?: boolean;
  PinCode?: string;
  ClientBaseID?: string;
  F?: string;
  I?: string;
  O?: string;
  BillAmount?: string;
  SupplyResourceContractNumber?: string;
  SupplyResourceContractDate?: string;
}
// [END] Payload and params data

// [START] Response data
interface IGuestMobileUsersInfoData {
  ID: Id;
  Phone: Phone;
  Name: GuestUserName;
}

export interface IGuestMobileUsersInfo {
  Data: IGuestMobileUsersInfoData;
}

export interface IAccountInfo {
  ID: number;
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

export interface IAddAccountByIdentResult {
  Login: string;
  IsDispatcher: boolean;
  Accounts: IAccountInfo[];
  Email: string;
  Phone: Phone;
  Fio: FIO;
  Birthday: string;
  acx: string;
  CompanyPhone: string;
  DispatcherPhone: string;
  AccessOSS: boolean;
  ShowOSSLink: boolean;
  OnlyElectronicBills: boolean;
  UserSettings: number | null;
  SpecialAccounts: ISpecialAccountInfo[];
  PremisesIntercoms: IPremiseIntercomInfo[];
}

export interface IAccountPrefixesResult {
  Prefix: string;
  Name: string;
}

export interface IAccountInfo {
  Ident: string;
  FIO: string;
  Address: string;
  Id: number;
  Company: string;
}

export interface IUserInfo {
  Accounts: IAccountInfo[];
  CanPay: boolean;
  Email: string;
  FIO: string;
  Login: string;
  Phone: string;
}
// [END] Response data

// [START] Methods
export interface IDeleteAccountByIdent {
  (payload: IDeleteAccountByIdentPayload): Promise<ICommonResult>;
}

export interface IUpdateProfile {
  (payload: IUpdateProfilePayload): Promise<ICommonResult>;
}

export interface IGetGuestMobileUsers {
  (): Promise<IGuestMobileUsersInfo>;
}

export interface IAddGuestMobileUser {
  (payload: IAddGuestMobileUserPayload): Promise<ICommonResult>;
}

export interface IDeleteGuestMobileUser {
  (payload: IDeleteGuestMobileUserPayload): Promise<ICommonResult>;
}

export interface IDeleteMobileUser {
  (): Promise<ICommonResult>;
}

export interface IAddAccountByIdent {
  (payload: IAddAccountByIdentPayload): Promise<IAddAccountByIdentResult>;
}

export interface IGetAccountPrefixes {
  (): Promise<IAccountPrefixesResult[]>;
}

export interface IGetClientBases {
  (): Promise<INamedValue[]>;
}

export interface IChangePassword {
  (payload: { newPassword: string }): Promise<ICommonResult>;
}

export interface IGetUserInfo {
  (): Promise<IUserInfo>;
}
// [END] Methods

