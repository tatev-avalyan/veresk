export interface IRequest {
  date: string
  requestId: number
  requestNumber: string
  type: string
  status: string
  statusId: number
  isReaded: boolean
  isClosed: boolean
}

export interface IRequestsGroup {
  year: string
  requests: IRequest[] | []
}

export interface ICloseRequestModalForm {
  mark?: number | null
  text: string
}