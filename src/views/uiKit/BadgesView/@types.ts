import { TagType } from '@/@types/components/ui/tags'

export interface IBadge {
  name: string,
  title: string | number | null,
  size: 'small' | 'middle' | 'big',
  value: any
}

export interface ILabel {
  name: string,
  title: string,
  icon?: string,
  type: TagType
}