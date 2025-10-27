interface IListItem {
  title: string,
  subtitle?: string,
  type: string,
  transperent?: boolean,
}

export interface IProps {
  list: IListItem[]
}