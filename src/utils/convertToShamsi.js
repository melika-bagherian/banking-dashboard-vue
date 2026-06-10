import dayjs from 'dayjs'
import jalaliday from 'jalaliday'

dayjs.extend(jalaliday)
function ConvertToShamsi(date) {
  return dayjs(date).calendar('jalali').format('HH:mm YYYY/MM/DD ')
}

export default ConvertToShamsi
