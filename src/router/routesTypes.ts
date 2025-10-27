import { RouteRecordRaw } from 'vue-router';

interface IRouteMeta {
  requiresAuth: boolean;
  title?: string;
  layout?: string;
}

export type IUnauthorizedRoute = RouteRecordRaw & {
  meta: IRouteMeta & {
    requiresAuth: false;
  };
};

export type IAuthorizedRoute = RouteRecordRaw & {
  meta: IRouteMeta & {
    requiresAuth: true;
  };
};
