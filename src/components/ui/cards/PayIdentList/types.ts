interface IListItem {
  title: string
  ident: string
  cost: number
  date: string
  address: string
  organization: string
}

export interface IProps {
  list: IListItem[]
}