import dayjs from "dayjs"
import localizedFormat from 'dayjs/plugin/localizedFormat.js'
import customParseFormat from 'dayjs/plugin/customParseFormat.js'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import duration from 'dayjs/plugin/duration' 
require(`dayjs/locale/ru`)

dayjs.extend(customParseFormat)
dayjs.extend(isSameOrAfter)
dayjs.extend(isSameOrBefore)
dayjs.extend(duration);

const language = localStorage.getItem('language')
const locale = language ? language : 'ru'

if (locale === 'ru') {
  dayjs.locale('ru')
}
  
dayjs.extend(localizedFormat)

export default {
  install: (app: any) => {
    const globalDayjs = dayjs

    // This is what you want:
    app.config.globalProperties.$dayjs = globalDayjs

    // But this is the recommended approach:
    app.provide('dayjs', globalDayjs)

    // feel free to use both at once though
  }
}