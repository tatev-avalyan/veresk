type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface IAlertProps {
  title?: string;
  text?: string;
  type: AlertType;
  showIcon?: boolean;
  footerButtonText?: string;
}