/**
 * Конвертер значения объема файла в байтах в заданный или наиболее подходяший формат
 * Нужен для отображения объема файла
 * 
 * @param    {number}  bytes  Исходное значение в байтах
 * 
 * @returns  {string}         Форматированная строка
 */
export const convertBytesToSpecifiedFormat = (bytes: number, format?: string): string => {
  const sizes: string[] = ["Bytes", "KB", "MB", "GB", "TB"];

  if (bytes === 0) {
    return `${bytes} ${sizes[0]}`;
  }
  
  const sizeInKb = 1024;
  const exponentBase: number = Math.log(sizeInKb);

  // Если формат задан, находим индекс формата в массиве sizes
  const specifiedFormatIndex = sizes.indexOf(format as string);
  let exponent: number;

  if (specifiedFormatIndex !== -1) {
    exponent = specifiedFormatIndex;
  } else {
    exponent = Math.min(
      parseInt(Math.floor(Math.log(bytes) / exponentBase).toString(), 10),
      sizes.length - 1
    );
  }

  if (exponent === 0) {
    return `${bytes} ${sizes[exponent]}`;
  }

  const sizeInSpecifiedFormat: number = bytes / Math.pow(sizeInKb, exponent);

  const formattedSize: string = sizeInSpecifiedFormat.toFixed(1);

  return `${formattedSize} ${sizes[exponent]}`;
};

/**
 * Конвертер значения объема файла в байтах в заданный или наиболее подходяший формат
 * Нужен для вычислений, использующих объем файла
 * 
 * @param    {number}  bytes  Исходное значение в байтах
 * 
 * @returns  {number}         Конверитрованное значение
 */
export const convertBytesToSpecifiedValue = (bytes: number, format?: string): number => {
  const stringValue: string = convertBytesToSpecifiedFormat(bytes, format);
  const value: string = stringValue.split(' ')[0] || '0';
  return Number(value);
}
