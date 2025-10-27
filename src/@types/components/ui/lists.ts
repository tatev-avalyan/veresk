export interface IHeader {
  title: string,
  subtitle?: string,
}

export interface IList {
  title: string,
  subtitle?: string
}

export type List = IList[] | string[] | any

export interface IListProps {
  showHeader?: boolean,
  showFooter?: boolean,
  header?: IHeader,
  list: List,
}