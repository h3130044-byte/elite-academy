import { teachers } from '../data'
import { nextDays, SLOT_TIMES, isoDay, fmtDate } from './schedule'

const NAMES = [
  ['مريم عبد الرحمن', '01012345678'], ['أحمد سيد حسن', '01198765432'],
  ['يوسف ناصر محمد', '01234567890'], ['نور هشام', '01055512345'],
  ['كريم فؤاد', '01555123456'], ['سلمى محمود', '01098761234'],
  ['عمر خالد', '01123456789'], ['هبة الله سامي', '01287654321'],
  ['ملك أشرف', '01144556677'], ['زياد مصطفى', '01066778899'],
  ['فاطمة الزهراء', '01277889900'], ['عبد الرحمن طارق', '01566778899'],
  ['جنى وليد', '01011223344'], ['محمد عمرو', '01122334455']
]

// (teacher index, day index, slot index) — all unique
const SLOTS_MAP = [
  [0, 0, 0], [1, 0, 1], [2, 1, 2], [3, 0, 3], [0, 1, 1], [1, 1, 0], [2, 2, 3],
  [3, 2, 0], [0, 3, 2], [1, 3, 1], [2, 3, 0], [3, 4, 3], [0, 4, 0], [1, 5, 2]
]

export function makeSeedBookings() {
  const days = nextDays(6)
  return SLOTS_MAP.map(([t, d, s], i) => {
    const teacher = teachers[t]
    const day = days[d]
    const [name, phone] = NAMES[i]
    return {
      id: 'seed-' + i,
      code: 'EL-' + (1100 + i * 13),
      teacherId: teacher.id,
      teacherName: teacher.name,
      subject: teacher.subject,
      day: isoDay(day),
      dayLabel: fmtDate(day),
      slot: SLOT_TIMES[s],
      name,
      phone,
      status: 'مؤكد',
      createdAt: new Date(Date.now() - (i + 1) * 3600 * 1000).toISOString(),
      seeded: true
    }
  })
}

export const SEED = makeSeedBookings()
