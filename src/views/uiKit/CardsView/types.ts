export interface IManageAccessItem {
  title: string,
  subtitle?: string,
  type: string,
  transperent?: boolean
}

export interface IHistoryAccessItem {
  title: string,
  date: string,
  item?: string,
  type: string,
}

export interface ICameraItem {
  title: string
  subtitle?: string
  preview?: string
}

export interface IAccessItem {
  title: string
  entrance: string
  open: boolean
}