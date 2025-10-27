export interface ISmallButton {
  name: string,
  type: 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'info',
  disabled: boolean,
}

export type ITextButton = ISmallButton

export interface IChipButton {
  name: string
  model: boolean
  text: string
  disabled: boolean
}