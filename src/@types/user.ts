import { INamedValue } from '@/@types/api/common'
import { 
  IGuestMobileUsersInfo,
  IAccountPrefixesResult,
} from '@/@types/api/user'
import { ILoginResult } from '@/@types/api/auth'

export interface IState {
  guestMobileUsers: IGuestMobileUsersInfo | null;
  clientBases: INamedValue[] | [];
  accountPrefixes: IAccountPrefixesResult[] | [];
  user: ILoginResult | null;
}