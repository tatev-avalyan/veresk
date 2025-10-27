import { RouteLocationRaw } from "vue-router/";

export type AppTheme = 'light' | 'dark';

export interface IAppThemeColors {
  PrimaryInverse: string;
  Accent: string;
  ElmHover: string;
  Brand1: string;
  Brand2: string;
  Brand3: string;
  Brand4: string;
  Skin: string;
  SignError: string;
  SignSuccess: string;
  OnSign: string;
  Back: string;
  Back2: string;
  SelectionPrimary1: string;
  SelectionPrimary2: string;
  SelectionPrimary3: string;
}

export interface IAppMenu {
  id: number;
  name_app: string;
  simple_name: string;
  visible: number;
}

interface IAccountByIdentOptions {
  promtClientBaseID: boolean;
  promtF: boolean;
  promtI: boolean;
  promtO: boolean;
  promtPinCode: boolean;
  pinCodeFieldName: string;
  promtBillAmount: boolean;
  promtSupplyResourceContract: boolean;
}

export interface IAppSetting {
  showAds: boolean;
  adsType: number;
  adsCodeIOS: string;
  adsCodeAndroid: string;
  enableOSS: boolean;
  useDispatcherAuth: boolean;
  color: string;
  servicePercent: number;
  DontShowDebt: boolean;
  HighlightDebtInRed: boolean;
  registerWithoutSMS: boolean;
  сheckCrashSystem: boolean;
  menu: IAppMenu[];
  main_name: string;
  phone: string;
  address: string;
  appLinkIOS: string;
  appLinkAndroid: string;
  appLinkAppGallery: string;
  appIconFile: string;
  siteIconFile: string;
  bonusOfertaFile: string;
  useBonusSystem: boolean;
  chooseIdentByHouse: boolean;
  startScreen: string;
  styleOfEvaluation: string;
  language: string;
  useAccountPinCode: boolean;
  requireBirthDate: boolean;
  disableCommentingRequests: boolean;
  districtsExists: boolean;
  housesExists: boolean;
  streetsExists: boolean;
  premisesExists: boolean;
  appTheme: AppTheme; // string
  showOurService: boolean;
  showButtonPayAll: boolean;
  blockUserAuth: boolean;
  MockupCount: number;
  MockupMaxWidth: number;
  MockupMaxHeight: number;
  isRequiredEntrance: boolean;
  isRequiredFloor: boolean;
  disableBulkRequestsClosing: boolean;
  enableCreationPassRequests: boolean;
  requestTypeForPassRequest: boolean;
  requestTypeForTariffChange: boolean | null;
  disablePermanentPasses: boolean;
  hidePassRequestLifetime: boolean;
  insuranceSwitchIsOffByDefault: boolean;
  hidePremiseNumberInAddress: boolean;
  useSeparatedFinePayment: boolean;
  allowMeterVerificationRequest: boolean;
  showEmergencyPhoneOnRequest: boolean;
  dispatcherPhone: string;
  showDispatcherPhone: boolean;
  useOriginalIdent: boolean;
  useClientBasesForIntegration: boolean;
  AddAccountByIdentOptions: IAccountByIdentOptions;
  hideMetersValuesRecognitionByPhoto: boolean;
  notifyUsersOfEmptyEmail: boolean;
  accountSelectMode: string | null;
  apiUrl: string;
  virtualPath: string;
  //
  PrimaryInverse: string;
  Accent: string;
  ElmHover: string;
  Brand1: string;
  Brand2: string;
  Brand3: string;
  Brand4: string;
  Skin: string;
  SignError: string;
  SignSuccess: string;
  OnSign: string;
  Back: string;
  Back2: string;
  SelectionPrimary1: string;
  SelectionPrimary2: string;
  SelectionPrimary3: string;
}

export interface IMenuItem {
  title: string;
  route: RouteLocationRaw;
  order: number;
}

export interface ISearchMenuItem extends IMenuItem {
  searchTitle: string | string[];
}

export interface IAppLink {
  name: string;
  icon: string;
  href?: string | '#';
}

// STORE

export interface IState {
  appSettings: IAppSetting | null;
  appTheme: AppTheme;
}
