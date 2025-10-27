import { Component as TVueComponent } from 'vue'

export interface IPush {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  footer: string
  showClose: boolean
  duration: number,
  slots?: {
    default?: TVueComponent
    footer?: TVueComponent
  }
}

export interface ISnackbar {
  id: string
  message: string
  duration: number
  vertical?: boolean
  action?: {
    title: string
    handler: {
      (): void
    }
  }
  showClose?: boolean
}

export type TCreatePush = {
  (
    options: {
      type?: 'success' | 'error' | 'warning' | 'info'
      message?: string
      footer?: string
      showClose?: boolean
      duration?: number
      slots?: {
        footer?: TVueComponent
      }
    }, 
  ): void
}

export type TCreateSnackbar = {
  (
    options: {
      message: string
      duration: number
      vertical?: boolean
      action?: {
        title: string
        handler: {
          (): void
        }
      }
      showClose?: boolean
    }
  ): void
}

export type TRemovePush = {
  (id: string): void
}

export type TRemoveSnackbar = {
  (id: string): void
}

export interface INotificationsPlugin {
  createPush: TCreatePush
  removePush: TRemovePush
  createSnackbar: TCreateSnackbar
  removeSnackbar: TRemoveSnackbar
  pushes: IPush[]
  snackbars: ISnackbar[]
}