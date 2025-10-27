import { INamedValue } from "@/@types/api/common"

type Id = number | null
type ArticleImgPath = string | null

export interface IArticle {
  id: Id
  img?: ArticleImgPath
  title: string
}

export interface IArticleDetail extends IArticle {
  date: string
  text: string
  files: INamedValue[]
}