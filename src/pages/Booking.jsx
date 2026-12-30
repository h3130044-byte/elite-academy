import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { teachers } from '../data'
import { useStored } from '../lib/storage'
import { fmtDate, isoDay, bookingCode, AR_DAYS, AR_MONTHS, toAr, SLOT_TIMES, nextDays, hash, seedTaken } from '../lib/schedule'
import { SEED } from '../lib/seed'

export default function Booking() {
  const [teacherId, setTeacherId] = useState('t1')
  const [day, setDay] = useState(null)
  const [slot, setSlot] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState(null)
  const [bookings, setBookings] = useStored('elite_bookings', [])
  const [seeded] = useStored('elite_seeded', SEED)

  const days = useMemo(() => nextDays(6), [])
  const teacher = teachers.find((t) => t.id === teacherId)

  const taken = (d, s) => {
    const key = isoDay(d)
    if (seedTaken(teacherId, key, s)) return true
    const label = SLOT_TIMES[s]
    const hit = (b) => b.teacherId === teacherId && b.day === key && b.slot === label && b.status !== 'ملغي'
    return seeded.some(hit) || bookings.some(hit)
  }

  const submit = () => {
    const e = {}
    if (name.trim().length < 3) e.name = 'اكتب الاسم بالكامل (٣ حروف على الأقل)'
    if (!/^01[0125][0-9]{8}$/.test(phone.trim())) e.phone = 'رقم موبايل مصري صحيح من ١١ رقمًا، مثال 01012345678'
    if (!day) e.day = 'اختار اليوم'
    if (slot === null) e.slot = 'اختار الميعاد'
    setErrors(e)
    if (Object.keys(e).length) return
    const b = {
      id: 'bk-' + Date.now(),
      code: bookingCode(),
      teacherId,
      teacherName: teacher.name,
      subject: teacher.subject,
      day: isoDay(day),
      dayLabel: fmtDate(day),
      slot: SLOT_TIMES[slot],
      name: name.trim(),
      phone: phone.trim(),
      status: 'مؤكد',
      createdAt: new Date().toISOString()
    }
    setBookings([b, ...bookings])
    setConfirmed(b)
  }

  if (confirmed) {
    return (
      <section className="section">
        <div className="wrap">
          <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
            <div className="success">
              <div className="tick"><Icon name="check" size={36} /></div>
              <h2 className="h2">تم تأكيد الحجز</h2>
              <p className="lead" style={{ marginTop: 8 }}>هنبعتلك رسالة تأكيد على الموبايل قبل الحصة بيوم.</p>
              <div className="booking-card">
                <div className="kv"><span className="muted">كود الحجز</span><b className="num">{confirmed.code}</b></div>
                <div className="kv"><span className="muted">المدرس</span><b>{confirmed.teacherName}</b></div>
                <div className="kv"><span className="muted">المادة</span><b>{confirmed.subject}</b></div>
                <div className="kv"><span className="muted">اليوم</span><b>{confirmed.dayLabel}</b></div>
                <div className="kv"><span className="muted">الميعاد</span><b>{confirmed.slot}</b></div>
                <div className="kv"><span className="muted">الطالب</span><b>{confirmed.name}</b></div>
                <div className="kv"><span className="muted">الموبايل</span><b className="num">{confirmed.phone}</b></div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
                <Link to="/my-bookings" className="btn btn-navy">شوف حجوزاتي</Link>
                <button className="btn btn-ghost" onClick={() => { setConfirmed(null); setName(''); setPhone(''); setSlot(null); setDay(null) }}>
                  احجز موعد تاني
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link to="/">الرئيسية</Link> <span>/</span> <span style={{ color: '#E3B463' }}>حجز السنتر</span></div>
          <h1>احجز حصتك في السنتر</h1>
          <p>اختار المدرس، بعدها اليوم والميعاد المتاح، وأكد في أقل من دقيقة.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap lesson-grid">
          <div>
            <div className="card card-pad">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="q-no">١</span><b style={{ fontSize: 15.5 }}>اختار المدرس</b>
              </div>
              <div className="pick-grid">
                {teachers.map((t) => (
                  <button key={t.id} className={'pick' + (teacherId === t.id ? ' on' : '')} onClick={() => { setTeacherId(t.id); setSlot(null) }}>
                    <span className="av">{t.initials}</span>
                    <span>
                      <b>{t.name}</b>
                      <span>{t.subject} • {t.center}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card card-pad" style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="q-no">٢</span><b style={{ fontSize: 15.5 }}>اختار اليوم</b>
              </div>
              <div className="days">
                {days.map((d) => (
                  <button key={isoDay(d)} className={'day' + (day && isoDay(day) === isoDay(d) ? ' on' : '')} onClick={() => { setDay(d); setSlot(null) }}>
                    <b>{AR_DAYS[d.getDay()]}</b>
                    <i className="num">{toAr(d.getDate())}</i>
                    <span>{AR_MONTHS[d.getMonth()]}</span>
                  </button>
                ))}
              </div>
              {errors.day && <div className="err">{errors.day}</div>}
            </div>

            <div className="card card-pad" style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="q-no">٣</span><b style={{ fontSize: 15.5 }}>اختار الميعاد المتاح</b>
              </div>
              {!day ? (
                <p className="small muted">اختار اليوم الأول عشان نشوف المواعيد المتاحة.</p>
              ) : (
                <div className="slots">
                  {SLOT_TIMES.map((s, i) => {
                    const isTaken = taken(day, i)
                    return (
                      <button key={s} className={'slot' + (slot === i ? ' on' : '')} disabled={isTaken} onClick={() => setSlot(i)}>
                        {s}{isTaken ? ' — مكتمل' : ''}
                      </button>
                    )
                  })}
                </div>
              )}
              {errors.slot && <div className="err">{errors.slot}</div>}
            </div>

            <div className="card card-pad" style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span className="q-no">٤</span><b style={{ fontSize: 15.5 }}>بيانات الطالب</b>
              </div>
              <div className="field">
                <label>الاسم بالكامل</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: أحمد محمد علي" />
                {errors.name && <div className="err">{errors.name}</div>}
              </div>
              <div className="field">
                <label>رقم الموبايل</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" inputMode="tel" />
                {errors.phone && <div className="err">{errors.phone}</div>}
              </div>
              <button className="btn btn-gold btn-block" style={{ marginTop: 18 }} onClick={submit}>
                تأكيد الحجز <Icon name="check" size={18} />
              </button>
              <p className="small muted" style={{ marginTop: 10, textAlign: 'center' }}>الحجز مجاني، والدفع في السنتر.</p>
            </div>
          </div>

          <aside className="sticky-side">
            <div className="card card-pad">
              <b style={{ fontSize: 15 }}>ملخص الحجز</b>
              <div className="kv"><span className="muted">المدرس</span><b>{teacher.name}</b></div>
              <div className="kv"><span className="muted">المادة</span><b>{teacher.subject}</b></div>
              <div className="kv"><span className="muted">اليوم</span><b>{day ? fmtDate(day) : '—'}</b></div>
              <div className="kv"><span className="muted">الميعاد</span><b>{slot !== null ? SLOT_TIMES[slot] : '—'}</b></div>
              <div className="kv"><span className="muted">المكان</span><b>{teacher.center}</b></div>
              <div className="note" style={{ marginTop: 14 }}>
                <Icon name="users" size={16} /> المقاعد محدودة: ١٢ طالب في المجموعة.
              </div>
              <Link to="/my-bookings" className="btn btn-ghost btn-block" style={{ marginTop: 12 }}>شوف حجوزاتي</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
