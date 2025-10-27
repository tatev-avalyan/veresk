export interface IInvoice {
  id: number
  month: string
  year: string
  identNumber: string
  address: string
  cost: number
  totalCost: number
  allowDownload: boolean
}

export interface IAccountsListItem {
  title: string;
  ident: string;
  date: string;
  address: string;
  organization: string;
  cost: number;
  id: number;
  sumFine: number;
  value: string;
  subtitle: string;
  isChecked: boolean;
}