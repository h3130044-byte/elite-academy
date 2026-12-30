import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { subjectById, subjects, teachers } from '../data'
import { useStored } from '../lib/storage'

export default function SubjectPage() {
  const { slug } = useParams()
  const subject = subjectById(slug) || subjects[0]
  const [done] = useStored('elite_progress', [])
  const lessons = subject.chapters.flatMap((c) => c.lessons)
  const finished = lessons.filter((l) => done.includes(l.id)).length
  const pct = Math.round((finished / lessons.length) * 100)
  const teacher = teachers.find((t) => t.subject === subject.name) || teachers[0]

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link to="/">الرئيسية</Link> <span>/</span> <span>المواد</span> <span>/</span> <span style={{ color: '#E3B463' }}>{subject.name}</span>
          </div>
          <h1>{subject.name}</h1>
          <p>{subject.tagline} — {subject.chapters.length} أبواب، {lessons.length} دروس مصورة، و{lessons.reduce((a, l) => a + l.questions.length, 0)} سؤال تفاعلي.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap lesson-grid">
          <div>
            {subject.chapters.map((c, i) => (
              <div key={c.id} className="chapter" style={{ marginBottom: 18 }}>
                <div className="chapter-head">
                  <span className="chapter-num">{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <b style={{ fontSize: 16 }}>{c.title}</b>
                    <div className="small muted">{c.lessons.length} دروس • {c.lessons.reduce((a, l) => a + l.questions.length, 0)} سؤال</div>
                  </div>
                  <Link to={`/quiz/${subject.slug}`} className="btn btn-ghost btn-sm">اختبار الباب</Link>
                </div>
                {c.lessons.map((l) => (
                  <Link key={l.id} to={`/lesson/${l.id}`} className="lesson-row">
                    <span className="lesson-play"><Icon name="play" size={14} /></span>
                    <span className="t">
                      <b>{l.title}</b>
                      <span>{l.minutes} دقيقة • {l.questions.length} أسئلة • {l.level}</span>
                    </span>
                    {done.includes(l.id) ? <span className="pill">تم</span> : <span className="pill off">لم يبدأ</span>}
                  </Link>
                ))}
              </div>
            ))}
          </div>

          <aside className="sticky-side">
            <div className="card card-pad">
              <b style={{ fontSize: 15 }}>تقدمك في المادة</b>
              <div className="pbar" style={{ margin: '12px 0 8px' }}><i style={{ width: `${pct}%` }} /></div>
              <div className="small muted">{finished} من {lessons.length} دروس مكتملة</div>
              <Link to={`/quiz/${subject.slug}`} className="btn btn-navy btn-block" style={{ marginTop: 16 }}>
                ابدأ الاختبار الشامل
              </Link>
              <Link to="/booking" className="btn btn-ghost btn-block" style={{ marginTop: 10 }}>
                احجز حصة مراجعة
              </Link>
            </div>
            <div className="card card-pad" style={{ marginTop: 16 }}>
              <div className="small muted">مدرس المادة</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
                <span className="quote-avatar" style={{ width: 46, height: 46, borderRadius: 14 }}>{teacher.initials}</span>
                <div>
                  <b style={{ fontSize: 15 }}>{teacher.name}</b>
                  <div className="small muted">{teacher.exp} • {teacher.center}</div>
                </div>
              </div>
              <div className="stars" style={{ marginTop: 10 }}>
                <Icon name="star" size={13} /> {teacher.rating} <span className="muted small">تقييم الطلبة</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
