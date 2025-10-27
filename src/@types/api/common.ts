interface IAnswerInfo {
  Text: string;
  ID: number;
  IsUserAnswer: boolean;
}
interface IQuestionInfo {
  ID: number;
  Text: string;
  // Тип вопроса:
  // single - одиночный выбор
  // multiple - множественный выбор
  // open - вводимый пользователем ответ
  AnswerType: string;
  // вопрос отвечен
  IsCompleteByUser: boolean;
  Answers: IAnswerInfo[];
}
interface IFileInfo {
  // описание
  Description: string;
  // cсылка на файл
  Link: string;
  // имя файла
  Name: string;
}
interface IBonusDiscountRate {
  // id л/сч
  AccountId: string;
  // номер л/сч
  Ident: string;
  // макс процент списания бонусов
  Rate: number;
}

interface IPollInfo {
  ID: number;
  Name: string;
  IsReaded: boolean;
  Questions: IQuestionInfo[];
}
export interface IAnnouncementInfo {
  ID: number;
  Created: string;
  Header: string;
  Text: string;
  QuestionGroupID: number;
  AdditionalServiceId: number;
  IsReaded: boolean;
  // файлы объявлений
  Files: IFileInfo[] | null;
}
export interface INewsInfo {
  ID: number;
  Header: string;
  ShortContent: string;
  Created: string;
  HasImage: boolean;
  // ссылка на картинку
  ImageLink: string;
  IsReaded: boolean;
}
interface IAdditionalService {
  ID: number;
  Name: string;
  Address: string;
  Description: string;
  HasLogo: boolean;
  Phone: string;
  Group: string;
  id_RequestType?: number;
  id_Account?: number;
  CanBeOrdered: boolean;
  ShowInAdBlock: string;
  ShopName: string;
  ShopID?: number;
  // координаты магазина на карте - широта
  ShopLat: string;
  // координаты магазина на карте - долгота
  ShopLng: string;
  // тип магазина (goods-товары, services-услуги)
  ShopType: string;
  // ссылка на логотип
  LogoLink: string;
  // id файла
  LogoFileId: string;
  // макс процент списания бонусов для лицевых счетов текущего пользователя
  BonusDiscountRates: IBonusDiscountRate[];
}

export interface IEventBlockData {
  // Опросы
  Polls: IPollInfo[];
  // Объявления
  Announcements: IAnnouncementInfo[];
  // Новости
  News: INewsInfo[];
  // Доп. услуги
  AdditionalServices: IAdditionalService[];
  // Доп. услуги c группировкой и сортировкой
  AdditionalServicesByGroups: IAdditionalService[];
  // AdditionalServicesByGroups: string[]
}

export interface ICommonResult {
  isSucceed?: boolean;
  error?: string;
}

export interface ICommonResultExtended extends ICommonResult {
  ErrorCode?: string; // https://wiki.sm-center.ru:1085/doku.php?id=api_core#%D1%81%D0%BF%D0%B8%D1%81%D0%BE%D0%BA_%D0%BA%D0%BE%D0%B4%D0%BE%D0%B2_%D0%BE%D1%88%D0%B8%D0%B1%D0%BE%D0%BA
}

export interface INamedValue {
  ID: number;
  Name: string;
}
