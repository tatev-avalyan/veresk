/**
 * Определятор девайса, на котором производится ренедеринг.
 * Дублирует madia-запросы из css
 */

/**
 * Если устройство - телефон
 * @returns {boolean}
 */
export const isMobile = () => {
  if (window.matchMedia('(max-width: 767px)').matches) {   
    return true
  }
  
  return false
}

/**
 * Если устройство - планшет
 * @returns {boolean}
 */
export const isTablet = () => {
  if (window.matchMedia('(min-width: 768px) and (max-width: 1279px)').matches) {
    return true
  }

  return false
}

/**
 * Если устройство - ПК или ноутбук
 * @returns {boolean}
 */
export const isDesktop = () => {
  if (window.matchMedia('(min-width: 1280px)').matches) {
    return true
  }

  return false
}