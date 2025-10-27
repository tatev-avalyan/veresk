import { ICommonResult, INamedValue } from '@/@types/api/common'

// PROPS

export interface IRequestInfo {
  ID: number
  RequestNumber: string
  Added: string
  Name: string
  Status: string
  StatusID: number
  IsClosed: boolean
  IsPerformed: boolean
  IsPaid: boolean
  IsReadedByClient: boolean
  AuthorId: number
  Ident: string
  Address: string
  SourceType: string
  MalfunctionType: string
  DetailedMalfunctionType: string
  PerofmerName: string
  RequestTerm: string
  PriorityName: string
  PriorityId: number
  Debt: number
  Source: string
  TypeID: number
  TypeName: string
  HasPass: boolean
  PassIsConstant: boolean
  PassExpiration: string
  IsDocument: boolean
  DocumentIsApproving: boolean
  DocumentApprovementRequired: boolean
  DocumentType: string
  PhonogramType: string
  PaymentConfirmationRequired: boolean
  District: string
  CanPayOnMobileApp: boolean
}

export interface IRequestList {
  data: never[]
  Requests: IRequestInfo[]
  UpdateKey: string | null
}

export interface IRequestMessage {
  ID: number
  Added: string
  AuthorName: string
  Text: string
  FileID: number
  IsSelf: boolean
  id_DebtorsCasesPreTrialWorkType?: number

  IsHidden: boolean
  IsQuiteHidden: boolean
  IsRequestAuthor: boolean
}

export interface IRequestFile {
  ID: number
  Added: string
  AuthorName: string
  Name: string
  IsSelf: boolean
  FileSize: number
}

export interface IRequestPass {
  CategoryId: number
  CategoryName: string
  FIO: string
  PassportData: string
  VehicleMark: string
  VehicleNumber: string
  VehicleColor: string
  Expiration: string
}

export interface IPassCategory {
  id: number
  title: string
}

export interface IRequestsReceiptItem {
  ID: number
  Name: string
  AdditionalServiceId?: number
  Price: number
  Quantity: number
  Amount: number
  BonusAmount: number
}

export interface IRequestContent extends IRequestInfo {
  Phone: string
  Address: string
  TypeID: number
  TypeName: string
  PaidRequestStatus: string
  PaidRequestCompleteCode: string
  IsPaidByUser: boolean
  PaidSumm: number
  PaidServiceText: string
  Source: string
  ShopId: number
  AcceptedDispatcher: string
  Messages: IRequestMessage[]
  Files: IRequestFile[]
  ReceiptItems: IRequestsReceiptItem[]
  PassInfo: IRequestPass
}

export interface IRequestsUpdate {
  NewUpdateKey: string
  UpdatedRequests: number[]
  CurrentRequestUpdates?: IRequestContent
}

export interface IRequestAdditionalFieldValue {
  ParameterId: number
	Value: string
}

export interface IIDResult extends ICommonResult {
  id: number
  listId: number[]
  requestNumbers: string[]
}

export interface IRequestType extends INamedValue {
  SubTypes?: IRequestType[]
  HasSubTypes: boolean
}

export interface IRequestAdditionalField extends INamedValue {
  Id: number
	Name: string
	DataType: string
	RequestTypeId?: number
	RequestType: string
	MalfunctionTypeId?: number
	MalfunctionType: string
	DetailedMalfunctionTypeId?: number
	DetailedMalfunctionType: string
	IsRequired: boolean
	Options: INamedValue[]
}

export interface IHouseProfile {
  ID: number
	Address: string
	Number: string
	UniqueNum: string
	DistrictId: string
}

export interface IR731Premise {
  ID: number
	Number: string
	UniqueNum: string
	Entrance: string
  EntranceID?: number
	IsNonresidential: boolean
}

export interface IFileInfo {
  id: number
  name: string
}

// METHODS

export interface IGetList {
  (): Promise<IRequestList>
}

export interface IGetDetails {
  (id: number): Promise<IRequestContent>
}

export interface IGetUpdates {
  updateKey?: number
  currentRequestId?: number
}

export interface ICreateRequest {
  ident: number
  accountId?: number
  typeID: number
  subTypeID?: number
  text: string
  floor?: string
  entrance?: string
  additionalFields?: IRequestAdditionalFieldValue
  // Платная заявка:
  isPaid?: boolean
  paidSum?: number
  paidServiceText?: string
  shopId?: number
  receiptItems?: IRequestsReceiptItem[]
  // Заявка на пропуск:
  passCategoryId?: number // ID категории ТС (1 - пешеход, 2 - мотоцикл, 3 - легковой, 4 - газель, 5 - грузовой, 6 - миксер, 7 - велосипед)
  passFIO?: string
  passPassportData?: string
  passVehicleMark?: string
  passVehicleNumber?: string
  passVehicleColor?: string
  passIsConstant?: boolean
  passDateEnd?: Date // строка формата yyyy-MM-dd HH:mm:ss дата окончания пропуска по UTC. Можно не указывать, тогда дата будет вычеслена по настройкам базы
  // Если заявка - дополнительная услуга:
  additionalServiceId?: number
  // Если будут догружаться файлы:
  waitComplete?: boolean // true, если будут файлы (по умолчанию false). После загрузки файлов нужно вызвать метод RequestCreationCompleted, чтобы на e-mail разослались уведомления с загруженными вложениями.
}

export interface IRequestCreationCompleted {
  (requestId: number): Promise<ICommonResult>
}

export interface IGetFile {
  (id: number): Promise<Blob>
}

export interface IAddMessage {
  (
    payload: {
      requestId: number | null;
      text: string;
      debtorsCasesPreTrialWorkTypeID?: number;
    }
  ): Promise<ICommonResult>
}

export interface IAddFile {
  (
    // payload: {
    //   file: File
    //   requestId: number
    // }
    payload: FormData
  ): Promise<ICommonResult>
}

export interface ICloseRequest {
  (
    payload: {
      requestId: number
      text: string
      mark?: number | null
    }): Promise<ICommonResult>
}

export interface ICancelRequest {
  (requestId: number): Promise<ICommonResult>
}

export interface IGetRequestTypes {
  (): Promise<IRequestType[]>
}

export interface IGetRequestAdditionalFields {
  (): Promise<IRequestAdditionalField[]>
}

export interface IGetVehicleMarks {
  (): Promise<string[]>
}

export interface ISendPaidRequestCompleteCodeOnline {
  (
    payload: {
      requestId: number
      phone: string
    }
  ): Promise<ICommonResult>
}

export interface ISendPaidRequestCompleteCodeCash {
  (
    payload: {
      requestId: number
      phone: string
    }
  ): Promise<ICommonResult>
}

export interface ISetReadedFlag {
  (requestId: number): Promise<ICommonResult>
}

export interface ICheckRequestSumIsVerified {
  (requestId: number): Promise<boolean>
}

export interface IGetHouses {
  (street?: string): Promise<IHouseProfile[]>
}

export interface IGetHouseData {
  (id: number): Promise<IR731Premise[]>
}

export interface IAddBotCall {
  (
    payload: {
      files: File[]
      requestID: number
      dateTime: Date // UTC
      duration: number
      direction: 'IN' | 'OUT'
      phone: string
    }
  ): Promise<ICommonResult>
}