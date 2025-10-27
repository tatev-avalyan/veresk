import type { IMeterInfo, METER_STATUS_MAP } from '@/@types/api/meters';
import type { IAccountingInfo } from '@/@types/api/accounting';
import type { TagType } from '@/@types/components/ui/tags';
import type { ISelectOption as ISmSelectComponentOptions } from '@/@types/components/ui/forms';

import {
  VERIFICATION_STATUS_KEY,
  TRANSFER_STATUS_KEY,
  TRANSFERED_STATUS_KEY,
  CLOSED_STATUS_KEY,
  BLOCKED_STATUS_KEY,
  DISABLED_STATUS_KEY,
} from '@/@types/api/meters';

export const COLD_WATER_RESOURSE = 'Холодная вода';
export const HOT_WATER_RESOURSE = 'Горячая вода';
export const WASTE_WATER_RESOURSE = 'Сточные воды';
export const ELECTRICAL_ENERGY_RESOURSE = 'Электрическая энергия';
export const GAS_RESOURSE = 'Газ';
export const DOMESTIC_GAS_RESOURSE = 'Бытовой газ в баллонах';
export const SOLID_FUEL_RESOURSE = 'Твердое топливо';
export const HEAT_ENERGY_RESOURSE = 'Тепловая энергия';

export const RESOURSE_ICONS_MAP = {
  [COLD_WATER_RESOURSE]: 'ColdWater',
  [HOT_WATER_RESOURSE]: 'HotWater',
  [WASTE_WATER_RESOURSE]: 'Water',
  [ELECTRICAL_ENERGY_RESOURSE]: 'Lightning',
  [GAS_RESOURSE]: 'Gas',
  [DOMESTIC_GAS_RESOURSE]: 'Gas',
  [SOLID_FUEL_RESOURSE]: 'Gas',
  [HEAT_ENERGY_RESOURSE]: 'Heating',
} as const;

export interface ITagComponentStatusMap {
  [TRANSFER_STATUS_KEY]: TagType;
  [VERIFICATION_STATUS_KEY]: TagType;
  [TRANSFERED_STATUS_KEY]: TagType;
  [CLOSED_STATUS_KEY]: TagType;
  [BLOCKED_STATUS_KEY]: TagType;
  [DISABLED_STATUS_KEY]: TagType;
}

export const TAG_COMPONENT_TYPES_MAP: ITagComponentStatusMap = {
  [TRANSFER_STATUS_KEY]: 'info',
  [VERIFICATION_STATUS_KEY]: 'warning',
  [TRANSFERED_STATUS_KEY]: 'success',
  [CLOSED_STATUS_KEY]: 'neutral',
  [BLOCKED_STATUS_KEY]: 'error',
  [DISABLED_STATUS_KEY]: 'neutral',
};

export interface IMeter {
  id: number;
  statusCode: keyof typeof METER_STATUS_MAP;
  resourse: keyof typeof RESOURSE_ICONS_MAP;
  customName: string | null;
  name: string | null;
  factoryNumber: string;
  meter: string | number;
  date: string;
}

export interface IMeters {
  [key: string]: { title: string; icon: string; list: IMeter[] };
}

export interface IMetersCategory {
  [key: string]: { title: string; icon: string };
}

export interface ITransmitModalState {
  show: boolean;
  loading: boolean;
  meter: IMeterInfo | null;
}

export interface IAlertsObject {
  defaultSuccessMessage: string;
  defaultErrorMessage: string;
}

export interface IAccountingInfoForOptions
  extends IAccountingInfo,
    ISmSelectComponentOptions {}
