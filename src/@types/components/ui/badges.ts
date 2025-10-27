type BadgeSize = 'small' | 'middle' | 'big';
type Value = string | number;

export interface IBadgeProps {
  size?: BadgeSize;
  title?: string;
  value?: Value;
}