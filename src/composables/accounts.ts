import { IAccountingInfo } from '@/@types/api/accounting';
interface IUseAccountReturns {
  getUniqueAccounts: (account: IAccountingInfo[]) => IAccountingInfo[]
}

export function useAccounts() {
  const getUniqueAccounts = (accounts: IAccountingInfo[]): IAccountingInfo[] => {
    return accounts.filter((account) => (
      /^\d+$/.test(account.Ident)
    ))
  }

  return <IUseAccountReturns> {
    getUniqueAccounts
  }
}
