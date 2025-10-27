export interface IEmergencyWorkInfo {
  Id: number;
  // Отображаемое пользователю описание АР
  Description: string;
  // Дата начала АР
  DateStart: string;
  // Дата окончания АР
  DateEnd: string; 
  // Список лицевых, для которых эта АР актуальна
  AccountIds: number[];
}

export interface IGetList {
  (): Promise<IEmergencyWorkInfo[]>
}