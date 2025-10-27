import { MaskType } from 'maska';
export type { Options as IAutoNumbericOptions } from 'autonumeric';
import { IFileData } from '@/@types/common';
import { Placement } from '@popperjs/core';

type NumberOrString = number | string;
type ErrorText = string | null
type HintText = string | null
type Label = string | null
type TabIndex = number | string;

// Input (general)

type InputType = 'text' | 'password' | 'phone';

interface IInputSearchResult {
  title: string;
  subtitle: string;
  value: any;
}

export interface IInputProps {
  modelValue: NumberOrString;
  label?: Label;
  type?: InputType;
  name?: string;
  required?: boolean;
  autocomplete?: string;
  readonly?: boolean;
  step?: NumberOrString;
  min?: NumberOrString;
  max?: NumberOrString;
  placeholder?: string;
  showCancel?: boolean; // showCancelButton
  id?: string;
  tabIndex?: TabIndex;
  hint?: HintText;
  error?: ErrorText;
  mega?: boolean; // mega?
  search?: boolean;
  searchResults?: IInputSearchResult[];
  showResultsByInput?: boolean;
  resultsMax?: number;
  maskOptions?: MaskType;
  disabled?: boolean;
}

// Number input

export type NumberInputValue = string | number | null

export interface INumberInputProps {
  modelValue: NumberInputValue;
  label?: Label;
  showCancel?: boolean;
  hint?: HintText;
  error?: ErrorText;
  disabled?: boolean;
  options?: any;
  parseNumber?: boolean;
}

// File input

export interface IInputFileProps {
  modelValue: IFileData[];
  multiply?: boolean;
  accept?: string[];
  id?: string;
  maxSize?: number // ! in kbs ! if 0, then no limit
  maxFileNumber?: number // if 0, then no limit
}

// Select

type SelectValue = string | number | null;
export type SelectModelValue = string | number | (string | number)[] | null;

export interface ISelectOption {
  title: string;
  value: SelectValue;
  subtitle?: string;
  [key: string]: any;
}

export interface ISelectProps {
  modelValue: SelectModelValue;
  options: ISelectOption[];
  id?: string
  label?: Label
  placeholder?: string
  hint?: HintText
  error?: ErrorText
  search?: boolean
  multiselect?: boolean
  loading?: boolean,
  clear?: boolean,
  disabled?: boolean,
}

// Textarea

export interface ITextareaProps {
  modelValue: string
  autoHeight?: boolean
}

// Textarea ALT

export interface ITextareaAltProps {
  modelValue: string
  autoHeight?: boolean
  label?: Label
  id?: string
  showCancel?: boolean
  hint?: HintText
  error?: ErrorText
}

// Radiobutton

type RadiobuttonSize = 'small' | 'big'

export interface IRadiobuttonProps {
  modelValue: boolean;
  tabIndex?: TabIndex;
  dataValue: any;
  label?: Label;
  ariaLabelledby?: string;
  size?: RadiobuttonSize;
  disabled?: boolean;
}

export interface IRadiobuttonReturnedItem {
  modelValue: boolean;
  dataValue: any;
}

// Radioset

type RadiosetModelValue = string | number | boolean

export interface IRadiosetItem {
  dataValue: any;
  label?: Label;
  disabled?: boolean;
  tabIndex?: TabIndex;
  ariaLabelledby?: string;
}

export interface IRadiosetProps {
  modelValue: RadiosetModelValue;
  list: IRadiosetItem[];
  size?: 'small' | 'big';
}

// Checkbox

type CheckboxSize = 'small' | 'big';

export interface ICheckboxProps {
  modelValue: boolean;
  fill?: boolean; // Второй вариант отображения "Квадрат"
  size?: CheckboxSize;
  label?: Label;
  tabIndex?: TabIndex;
  ariaLabelledby?: string;
  disabled?: boolean;
}

// Datepicker

// type DatepickerModelValue = string | Date | Date[];
// type DatepickerFormat = string | ((date: Date) => string) | ((dates: Date[]) => string);
// type DatepickerModelType = 'timestamp' | 'format' | string;
// type DatepickerState = boolean | null

// export interface IDatepickerProps {
//   modelValue: DatepickerModelValue;
//   label?: Label;
//   range?: boolean;
//   clearable?: boolean;
//   placeholder?: string;
//   disabled?: boolean;
//   readonly?: boolean;
//   required?: boolean;
//   state?: DatepickerState;
//   format?: DatepickerFormat;
//   enableTimePicker?: boolean;
//   modelType?: DatepickerModelType
//   maxDate?: Date;
//   minDate?: Date;
// }
export type DatepickerModelValue = NumberOrString | null
export type DatepickerRangeModelValue = { start: string; end: string } | string
type PopoverVisibility = 'click' | 'hover' | 'hover-focus' | 'focus';

interface PopoverOptions {
  visibility: PopoverVisibility; // When the popover appears
  placement: Placement; // Where the popover appears
  autoHide: boolean; // Auto-hide popover based on visibility
  showDelay: number; // Delay (ms) before popover is shown
  hideDelay: number; // Delay (ms) before popover is hidden
}

export type PopoverProp = boolean | Partial<PopoverOptions>;


export interface IDatepickerProps {
  modelValue: DatepickerModelValue;
  label?: Label;
  name?: string;
  required?: boolean;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  cancelable?: boolean; // showCancelButton
  id?: string;
  tabIndex?: TabIndex;
  hint?: HintText;
  error?: ErrorText;
  mask?: string;
  disabled?: boolean;
  popoverOptions?: PopoverProp;
  manualInput?: boolean;
  format?: string;
  columns?: number;
}

export interface IDatepickerRangeProps {
  modelValue: DatepickerRangeModelValue;
  label?: Label;
  name?: string;
  required?: boolean;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  cancelable?: boolean; // showCancelButton
  id?: string;
  tabIndex?: TabIndex;
  hint?: HintText;
  error?: ErrorText;
  mask?: string;
  disabled?: boolean;
  popoverOptions?: PopoverProp;
  manualInput?: boolean;
  displayFormat?: string;
  modelFormat?: string;
  columns?: number;
}

// Switcher

export interface ISwitcherProps {
  modelValue: boolean;
  showIcon?: boolean;
  disabled?: boolean;
  tabIndex?: TabIndex;
}