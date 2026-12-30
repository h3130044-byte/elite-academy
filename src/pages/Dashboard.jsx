import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { subjects, teachers, allLessons, totalLessons } from '../data'
import { useStored } from '../lib/storage'
import { SEED } from '../lib/seed'

const weeks = [
  { label: 'أسبوع ١', v: 46 }, { label: 'أسبوع ٢', v: 62 }, { label: 'أسبوع ٣', v: 58 },
  { label: 'أسبوع ٤', v: 74 }, { label: 'أسبوع ٥', v: 88 }, { label: 'أسبوع ٦', v: 96 }
]

const students = [
  { name: 'مريم عبد الرحمن', grade: 'تالتة ثانوي', subject: 'الرياضيات', score: '٩٢%', status: 'نشط' },
  { name: 'أحمد سيد', grade: 'تالتة أزهر', subject: 'الفيزياء', score: '٨٨%', status: 'نشط' },
  { name: 'يوسف ناصر', grade: 'تالتة ثانوي', subject: 'الأحياء', score: '٧٦%', status: 'نشط' },
  { name: 'نور هشام', grade: 'تالتة ثانوي', subject: 'الرياضيات', score: '٩٥%', status: 'نشط' },
  { name: 'كريم فؤاد', grade: 'تالتة أزهر', subject: 'الفيزياء', score: '٦٤%', status: 'متابعة' }
]

export default function Dashboard() {
  const [bookings] = useStored('elite_bookings', [])
  const [seeded] = useStored('elite_seeded', SEED)
  const allBookings = [...bookings, ...(seeded || [])]
  const questions = allLessons.reduce((a, l) => a + l.questions.length, 0)
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link to="/">الرئيسية</Link> <span>/</span> <span style={{ color: '#E3B463' }}>لوحة التحكم</span></div>
          <h1>لوحة تحكم الأكاديمية</h1>
          <p>نظرة سريعة على الطلبة والمحتوى والحجوزات.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="stat-grid" style={{ marginBottom: 20 }}>
            <div className="stat"><span>إجمالي الطلبة</span><b className="num">12,480</b><em>+312 هذا الشهر</em></div>
            <div className="stat"><span>الدروس المنشورة</span><b className="num">{totalLessons}</b><em>{subjects.length} مواد</em></div>
            <div className="stat"><span>بنك الأسئلة</span><b className="num">{questions}</b><em>تفاعلية بالكامل</em></div>
            <div className="stat"><span>حجوزات السنتر</span><b className="num">{allBookings.length}</b><em>{bookings.length} حجز جديد</em></div>
          </div>

          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <div className="card card-pad">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <b style={{ fontSize: 15 }}>تسجيلات جديدة</b>
                <span className="chip teal">آخر ٦ أسابيع</span>
              </div>
              <div className="bars">
                {weeks.map((w, i) => (
                  <div key={w.label} className={i === weeks.length - 1 ? 'hi' : ''}>
                    <i style={{ height: `${w.v}%` }} />
                    <span>{w.label.replace('أسبوع ', '')}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card card-pad">
              <b style={{ fontSize: 15 }}>توزيع الطلبة على المواد</b>
              <div style={{ marginTop: 16, display: 'grid', gap: 14 }}>
                {[{ n: 'الرياضيات', v: 78, c: '#1E4FD8' }, { n: 'الفيزياء', v: 64, c: '#0E9F87' }, { n: 'الأحياء', v: 52, c: '#C8963E' }].map((r) => (
                  <div key={r.n}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                      <span>{r.n}</span><span className="muted">{r.v}%</span>
                    </div>
                    <div className="pbar"><i style={{ width: `${r.v}%`, background: r.c }} /></div>
                  </div>
                ))}
              </div>
              <div className="note" style={{ marginTop: 18 }}>
                <Icon name="chart" size={16} /> الرياضيات أعلى مادة في التفاعل هذا الشهر.
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 20 }}>
            <div className="card-pad" style={{ paddingBottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <b style={{ fontSize: 15 }}>أحدث الطلبة</b>
              <Link to="/manage" className="btn btn-ghost btn-sm">إدارة الحجوزات</Link>
            </div>
            <div className="tbl-scroll" style={{ padding: '6px 8px 8px' }}>
              <table className="table">
                <thead><tr><th>الطالب</th><th>الصف</th><th>المادة</th><th>متوسط الاختبارات</th><th>الحالة</th></tr></thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.name}>
                      <td>{s.name}</td><td className="muted">{s.grade}</td><td>{s.subject}</td>
                      <td className="num">{s.score}</td>
                      <td><span className={'pill' + (s.status === 'نشط' ? '' : ' off')}>{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginTop: 20 }}>
            <div className="card-pad" style={{ paddingBottom: 0 }}><b style={{ fontSize: 15 }}>الدروس والأسئلة</b></div>
            <div className="tbl-scroll" style={{ padding: '6px 8px 8px' }}>
              <table className="table">
                <thead><tr><th>الدرس</th><th>المادة</th><th>المدة</th><th>الأسئلة</th><th>الحالة</th></tr></thead>
                <tbody>
                  {allLessons.slice(0, 8).map((l) => (
                    <tr key={l.id}>
                      <td><Link to={`/lesson/${l.id}`}>{l.title}</Link></td>
                      <td className="muted">{l.subject.name}</td>
                      <td className="num">{l.minutes} د</td>
                      <td className="num">{l.questions.length}</td>
                      <td><span className="pill">منشور</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-2" style={{ marginTop: 20 }}>
            {teachers.slice(0, 2).map((t) => (
              <div key={t.id} className="card card-pad" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <span className="quote-avatar" style={{ width: 50, height: 50, borderRadius: 15 }}>{t.initials}</span>
                <div style={{ flex: 1 }}>
                  <b style={{ fontSize: 15 }}>{t.name}</b>
                  <div className="small muted">{t.subject} • {t.exp}</div>
                </div>
                <span className="chip teal">{t.rating} ★</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
