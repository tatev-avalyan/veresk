export type NullableStringType = string | number | null;
export type TabId = string | number

export interface ITab {
  id: TabId;
  title: string;
  disabled?: boolean;
}

export interface ITabsProps {
  modelValue: NullableStringType;
  list: ITab[];
  useHash?: boolean;
  ariaControls?: NullableStringType;
  tabIndexStart?: number;
}