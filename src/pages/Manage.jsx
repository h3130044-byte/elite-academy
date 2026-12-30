import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { useStored } from '../lib/storage'
import { SEED } from '../lib/seed'

const order = (a, b) => (a.day + a.slot).localeCompare(b.day + b.slot)

export default function Manage() {
  const [bookings, setBookings] = useStored('elite_bookings', [])
  const [seeded, setSeeded] = useStored('elite_seeded', SEED)

  const rows = useMemo(() => {
    const mine = [...bookings].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    const demo = [...(seeded || [])].sort(order)
    return [...mine, ...demo]
  }, [bookings, seeded])
  const cancel = (id) => {
    if (String(id).startsWith('seed-')) setSeeded(seeded.map((b) => (b.id === id ? { ...b, status: 'ملغي' } : b)))
    else setBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'ملغي' } : b)))
  }
  const active = rows.filter((r) => r.status !== 'ملغي')

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link to="/">الرئيسية</Link> <span>/</span> <span style={{ color: '#E3B463' }}>إدارة الحجوزات</span></div>
          <h1>إدارة حجوزات السنتر</h1>
          <p>كل الحجوزات، المقاعد المتاحة، وإلغاء الحجز في ضغطة.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="stat-grid" style={{ marginBottom: 20 }}>
            <div className="stat"><span>إجمالي الحجوزات</span><b className="num">{rows.length}</b><em>كل المدرسين</em></div>
            <div className="stat"><span>حجوزات مؤكدة</span><b className="num">{active.length}</b><em>قابلة للحضور</em></div>
            <div className="stat"><span>ملغية</span><b className="num">{rows.length - active.length}</b><em>مقاعد محررة</em></div>
            <div className="stat"><span>المقاعد المتاحة</span><b className="num">{4 * 4 * 12 - active.length}</b><em>على ٤ أيام</em></div>
          </div>

          <div className="card">
            <div className="card-pad" style={{ paddingBottom: 6, display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <b style={{ fontSize: 15 }}>كل الحجوزات</b>
              <Link to="/booking" className="btn btn-gold btn-sm">حجز جديد</Link>
            </div>
            <div className="tbl-scroll" style={{ padding: '0 8px 8px' }}>
              <table className="table">
                <thead>
                  <tr><th className="col-sm-hide">الكود</th><th>الطالب</th><th className="col-sm-hide">الموبايل</th><th>المدرس</th><th>اليوم</th><th className="col-sm-hide">الميعاد</th><th>الحالة</th><th>إجراء</th></tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td className="num col-sm-hide">{r.code}</td>
                      <td>{r.name}</td>
                      <td className="num muted col-sm-hide">{r.phone}</td>
                      <td>{r.teacherName}</td>
                      <td className="muted">{r.dayLabel}</td>
                      <td className="num col-sm-hide">{r.slot}</td>
                      <td><span className={'pill' + (r.status === 'ملغي' ? ' red' : '')}>{r.status}</span></td>
                      <td>
                        {r.status !== 'ملغي'
                          ? <button className="btn btn-ghost btn-sm" onClick={() => cancel(r.id)}>إلغاء</button>
                          : <span className="small muted">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="note" style={{ marginTop: 18 }}>
            <Icon name="spark" size={16} /> الحجوزات اللي بتتعمل من صفحة الحجز بتظهر هنا فورًا، والإلغاء بيتحدث في نفس اللحظة.
          </div>
        </div>
      </section>
    </>
  )
}
