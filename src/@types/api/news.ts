import { INamedValue } from "@/@types/api/common";

export type IFile = INamedValue

export interface INewsInfoFull {
  ID: number
  Created: string
  Header: string
  Text: string
  HasImage: boolean
  ImageLink: string
  Files: IFile[]
}