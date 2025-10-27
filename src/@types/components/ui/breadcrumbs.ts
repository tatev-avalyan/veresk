import { RouteLocationRaw } from 'vue-router';

export type BreadcrumbsRoute = RouteLocationRaw | string | null

export interface IBreadcrumbsItem {
  text: string
  route?: BreadcrumbsRoute
  showChevron?: boolean
}

export interface IBreadcrumbsProps {
  items: IBreadcrumbsItem[];
}