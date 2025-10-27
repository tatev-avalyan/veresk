import { DatepickerRangeModelValue } from '@/@types/components/ui/forms'

/**
 * Конвертирует строковое значение даты формата DD.MM.YYYY в объект Date
 *
 * @param {String} dateString   Строка формата DD.MM.YYYY
 * @returns {Date} объект Date
 */

export const dateFromString = (dateString: string): Date => {
  console.log('dateString:', dateString);
  
  const dateParts = dateString.split('.');

  return new Date(+dateParts[2], +dateParts[1] - 1, +dateParts[0]);
};

/**
 * Форматирует дату в строку DD/MM/YYYY
 *
 * @param {Date} date Объект Дата
 * @returns {String} Строка формата DD.MM.YYYY
 */

export const formatDate = (date: Date): string => {
  return [
    date.getDate().toString().padStart(2, '0'),
    (date.getMonth() + 1).toString().padStart(2, '0'),
    date.getFullYear(),
  ].join('.');
};

/**
 * Создает период в формате строки
 *
 * @param {Date} dateStart Дата начала периода в формате Date
 * @param {Date} dateEnd Дата конца периода в формате Date
 * @returns {String} Строка формата 'DD.MM.YYYY - DD.MM.YYYY'
 */

export const createPeriodFromDate = (
  dateStart: Date,
  dateEnd: Date,
): DatepickerRangeModelValue => {
  const periodStart = formatDate(dateStart);
  const periodEnd = formatDate(dateEnd);

  // return `${periodStart} - ${periodEnd}`;
  return {
    start: periodStart,
    end: periodEnd
  };
};

/**
 * Возвращает период текущей недели в формате строки
 *
 * @returns {String} Строка формата 'DD.MM.YYYY - DD.MM.YYYY'
 */

export const getCurrentWeekPeriod = (): DatepickerRangeModelValue => {
  const currentDate = new Date();
  const dayStart = currentDate.getDate() + 1 - currentDate.getDay();
  const dayEnd = currentDate.getDate();
  const dateStart = new Date(currentDate.setDate(dayStart));
  const dateEnd = new Date(currentDate.setDate(dayEnd));

  return createPeriodFromDate(dateStart, dateEnd);
};

/**
 * Возвращает период текущего месяца в формате строки
 *
 * @returns {String} Строка формата 'DD.MM.YYYY - DD.MM.YYYY'
 */

export const getCurrentMonthPeriod = (): DatepickerRangeModelValue => {
  const currentDate = new Date();
  const dateStart = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  );

  return createPeriodFromDate(dateStart, currentDate);
};

/**
 * Возвращает период с начала текущего года в формате строки
 *
 * @returns {String} Строка формата 'DD.MM.YYYY - DD.MM.YYYY'
 */

export const getCurrentYearPeriod = (): DatepickerRangeModelValue => {
  const currentDate = new Date();
  const dateStart = new Date(currentDate.getFullYear(), 0, 1);

  return createPeriodFromDate(dateStart, currentDate);
};

/**
 * Возвращает период год с текущего момента в формате строки
 *
 * @returns {String} Строка формата 'DD.MM.YYYY - DD.MM.YYYY'
 */

export const getYearPeriod = (): DatepickerRangeModelValue => {
  const currentDate = new Date();
  const dateStart = new Date(
    new Date().setFullYear(new Date().getFullYear() - 1),
  );

  return createPeriodFromDate(dateStart, currentDate);
};

/**
 * Возвращает количество дней в периоде
 *
 * @returns {Number} Число
 */

export const daysInPeriod = (date1: any, date2: any): number => {
  const ONE_DAY = 1000 * 60 * 60 * 24;
  const differenceMs = Math.abs(date1 - date2);

  return Math.round(differenceMs / ONE_DAY);
};
