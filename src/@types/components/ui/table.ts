type Align = 'left' | 'center' | 'right';

interface IColumnSettings {
  align?: Align;
  bold?: boolean;
}

interface ISettings {
  alias?: string;
  id?: string;
  columns?: IColumnSettings[];
}

export interface ICommonAttributes {
  alias?: string;
  align?: Align;
}

export interface ITableHeader extends ICommonAttributes {
  title: string;
  bold?: boolean;
}

interface ICell extends ICommonAttributes {
  title?: string;
  html?: any; // зачем это тут? У нас же есть слоты
  id?: string;
}

interface IFooter extends ICommonAttributes {
  title?: string;
  html?: any; // зачем это тут? У нас же есть слоты
}

export interface ITableProps {
  settings?: ISettings;
  header?: ITableHeader[];
  body: ICell[][];
  footer?: IFooter[][];
}