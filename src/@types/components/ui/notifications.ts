interface IAction {
  title: string;
  handler: {
    (): void;
  };
}

export interface ISnackbarProps {
  id: string;
  message: string;
  duration: number;
  vertical?: boolean;
  action?: IAction;
  showClose?: boolean;
}