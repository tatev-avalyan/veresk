type NativeType = 'button' | 'submit'
type Title = string | null
type AriaLabel = string | null
export type ButtonType =
  | 'primary'
  | 'secondary'
  | 'error'
  | 'text'
  | 'success'
  | 'warning'
  | 'info';

// Button (general)

type ButtonSize = 'small' | 'middle' | 'big' | 'auto' | null;

export interface IButtonProps {
  type: ButtonType;
  nativeType?: NativeType;
  disabled?: boolean;
  loading?: boolean;
  title?: Title;
  tabIndex?: number;
  ariaLabel?: AriaLabel;
  size?: ButtonSize;
}

// Popup Button

export interface IPopupButtonProps {
  nativeType?: NativeType,
  title?: string | null,
  tabIndex?: number,
  ariaLabel?: string | null,
  iconName?: string | null,
}

// Rouded button

type RoudedButtonType = 'primary' | 'secondary' | 'error' | 'text'

export interface IRoundedButtonProps {
  modelValue?: boolean,
  nativeType?: NativeType,
  disabled?: boolean,
  type: RoudedButtonType,
  title?: Title,
  tabIndex?: number,
  ariaLabel?: AriaLabel,
}

// Icon button

export interface IIconButtonProps {
  nativeType?: NativeType
  iconName: string
  title?: string
  disabled?: boolean
}

// Text button

export interface ITextButtonProps {
  nativeType?: NativeType,
  type: ButtonType,
  disabled?: boolean,
  title?: Title,
  tabIndex?: number,
  ariaLabel?: AriaLabel,
}

// Segmented buttons

type SegmentedButtonType = 'left' | 'middle' | 'right'
type SegmentedButtonContent = string | HTMLElement

export interface ISegmentedButtonProps {
  modelValue?: boolean,
  nativeType?: NativeType,
  disabled?: boolean,
  type?: SegmentedButtonType,
  title?: Title,
  tabIndex?: number,
  ariaLabel?: AriaLabel,
}

export interface ISegmentedButtonItem {
  value?: boolean,
  content: SegmentedButtonContent,
  handler?: void, // TODO:
}

type SegmentedButtonProps = ISegmentedButtonProps | null

export interface ISegmentedButtonSetProps {
  items?: ISegmentedButtonItem[],
  buttonProps?: SegmentedButtonProps
}

export interface ISegmentedButtonSetClickEmitProps { 
  index: number, 
  item: ISegmentedButtonItem
}

// Card Button

export interface ICardButtonProps {
  text: string;
  disabled?: boolean;
}

// Chip button

export interface IChipButtonProps {
  modelValue: boolean
  nativeType?: NativeType 
  disabled?: boolean
  title?: Title
  tabIndex?: number
  ariaLabel?: AriaLabel
}

// Additional

type AdditionalButtonType = 'primary' | 'second' | 'error' | 'success' | 'warning' | 'info'

export interface IAdditionalButtonProps {
  type: AdditionalButtonType
  disabled?: boolean
}

// Second button

export interface ISecondButtonProps {
  disabled?: boolean;
  tabIndex?: number;
  ariaLabel?: AriaLabel;
}