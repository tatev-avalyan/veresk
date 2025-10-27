type Size = number | string;

export interface ISvgBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface IIconProps {
  name: string;
  size?: Size;
  color?: string;
  viewbox?: string;
}