interface IListItem {
  title: string,
  date: string,
  item?: string,
  type: string,
}

export interface IProps {
  list: IListItem[]
}