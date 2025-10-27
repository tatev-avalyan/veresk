import { ITabsProps } from '@/@types/components/ui/tabs'

export interface ITabs {
  title: string
  model: string | null
  useHash: boolean
  list: ITabsProps[]
  tabIndexStart: number
}