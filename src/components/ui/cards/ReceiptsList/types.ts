export interface IListItem {
  month: string
  ident: string
  address: string
  cost: number
  year: number
}

export interface IProps {
  list: IListItem[]
}