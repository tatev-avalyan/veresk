export interface IAccountsListItem {
  title: string;
  ident: string;
  cost: number;
  date: string;
  address: string;
  organization: string;
  id: string;
}

export interface IAccountsListItemProcessed extends IAccountsListItem {
  isChecked: boolean;
}