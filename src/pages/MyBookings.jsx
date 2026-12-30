import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { useStored } from '../lib/storage'

export default function MyBookings() {
  const [bookings, setBookings] = useStored('elite_bookings', [])
  const cancel = (id) => setBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'ملغي' } : b)))

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link to="/">الرئيسية</Link> <span>/</span> <span style={{ color: '#E3B463' }}>حجوزاتي</span></div>
          <h1>حجوزاتي في السنتر</h1>
          <p>كل حجز مؤكد بيظهر هنا بالكود والموعد. لو مش هتقدر تحضر، الغِ الحجز عشان مقعدك يتحرر.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          {bookings.length === 0 ? (
            <div className="card card-pad" style={{ textAlign: 'center', padding: 40 }}>
              <div className="tick" style={{ background: '#EEF2F9', color: '#5B6B87' }}><Icon name="calendar" size={32} /></div>
              <h2 className="h3">مفيش حجوزات لحد الآن</h2>
              <p className="lead" style={{ marginTop: 8 }}>اختار مدرسك ويومك واحجز في دقيقة.</p>
              <Link to="/booking" className="btn btn-gold" style={{ marginTop: 16 }}>احجز الآن</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 14 }}>
              {bookings.map((b) => (
                <div key={b.id} className="card card-pad">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <b style={{ fontSize: 16 }}>{b.teacherName}</b>
                        <span className={'pill' + (b.status === 'ملغي' ? ' red' : '')}>{b.status}</span>
                      </div>
                      <div className="small muted" style={{ marginTop: 4 }}>{b.subject} • {b.dayLabel} • {b.slot}</div>
                      <div className="small muted" style={{ marginTop: 2 }}>{b.name} • {b.phone}</div>
                    </div>
                    <div style={{ textAlign: 'start' }}>
                      <div className="small muted">كود الحجز</div>
                      <b className="num" style={{ fontSize: 17 }}>{b.code}</b>
                    </div>
                  </div>
                  {b.status !== 'ملغي' && (
                    <button className="btn btn-ghost btn-sm" style={{ marginTop: 12 }} onClick={() => cancel(b.id)}>إلغاء الحجز</button>
                  )}
                </div>
              ))}
              <Link to="/booking" className="btn btn-navy" style={{ justifySelf: 'start' }}>احجز موعد تاني</Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
