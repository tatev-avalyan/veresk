import { IEmergencyWorkInfo } from '@/@types/api/emergencyWorks';

export type FileType = "image" | "pdf" | "other";

export interface IFileData {
  file: File;
  type: FileType;
  url: string;
  size: string; // Это конвертированная и отформатированная строка
  originalSize?: number;
  name: string;
}

export interface ICSSVariables {
  light: Record<PropertyKey, string>;
  dark: Record<PropertyKey, string>;
}

// Emergency Works

export interface IEmergencyWork extends IEmergencyWorkInfo {
  completedText: string;
  formatedDateStart: string;
  formatedDateEnd: string;
}