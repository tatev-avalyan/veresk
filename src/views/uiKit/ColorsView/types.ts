export interface IColorItem {
  name: string,
  color: string,
  parent?: string
}

export interface IColorCategory {
  categoryName: string,
  data: IColorItem[]
}