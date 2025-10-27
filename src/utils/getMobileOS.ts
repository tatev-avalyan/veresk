/**
 * Определение операционной системы - андроид или ios
 * Функция возвращает 'iOS', 'Android' или 'unknown'.
 *
 * @returns {String}
 */
export const getMobileOperatingSystem = (): string => {
  const userAgent = navigator.userAgent || navigator.vendor;

  if (
    ((navigator as any)?.userAgentData &&
      (navigator as any)?.userAgentData.mobile &&
      (navigator as any)?.userAgentData.platform === 'Android') ||
    /Android/i.test(userAgent)
  ) {
    return 'Android';
  }

  if (
    ((navigator as any)?.userAgentData &&
      (navigator as any)?.userAgentData.mobile &&
      [
        'iPad Simulator',
        'iPhone Simulator',
        'iPod Simulator',
        'iPad',
        'iPhone',
        'iPod',
      ].includes((navigator as any)?.userAgentData.platform)) ||
    /iPhone|iPad|iPod/i.test(userAgent)
  ) {
    return 'IOS';
  }

  if (
    ((navigator as any)?.userAgentData &&
      (navigator as any)?.userAgentData.mobile &&
      (navigator as any)?.userAgentData.platform === 'Huawei') ||
    /Huawei/i.test(userAgent)
  ) {
    return 'Huawei';
  }

  return '';
};
