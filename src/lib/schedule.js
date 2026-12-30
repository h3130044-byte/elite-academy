export const AR_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
export const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
export const SLOT_TIMES = ['04:00 م', '05:30 م', '07:00 م', '08:30 م']

export const toAr = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d])
export const fmtDate = (d) => `${AR_DAYS[d.getDay()]} ${toAr(d.getDate())} ${AR_MONTHS[d.getMonth()]}`
export const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const bookingCode = () => 'EL-' + Math.floor(1000 + Math.random() * 9000)

export const hash = (s) => {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}
export const seedTaken = (tid, day, slot) => hash(tid + day + slot) % 3 === 0

export function nextDays(n = 6) {
  const out = []
  const base = new Date()
  for (let i = 1; i <= n; i++) {
    const d = new Date(base)
    d.setDate(base.getDate() + i)
    out.push(d)
  }
  return out
}
