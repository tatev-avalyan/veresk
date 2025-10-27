interface IListItem {
  title: string,
  entrance: string,
  open: boolean,
}

export interface IProps {
  list: IListItem[]
}