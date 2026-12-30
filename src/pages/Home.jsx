import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { subjects, teachers, testimonials } from '../data'

const counts = (s) => {
  const chapters = s.chapters.length
  const lessons = s.chapters.reduce((a, c) => a + c.lessons.length, 0)
  const questions = s.chapters.reduce((a, c) => a + c.lessons.reduce((x, l) => x + l.questions.length, 0), 0)
  return { chapters, lessons, questions }
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <span className="eyebrow on-dark"><Icon name="spark" size={14} /> منصة معتمدة للثانوية العامة والأزهر</span>
            <h1>طريقك إلى <em>النخبة</em> يبدأ بدرس واحد</h1>
            <p className="lead">
              شرح مصور لكل باب، ملخصات مركزة، وبنك أسئلة يصحح نفسه ويشرح لك سبب الإجابة.
              كل ده مع متابعة حقيقية من مدرسين متخصصين وحجز مباشر لحصص السنتر.
            </p>
            <div className="hero-actions">
              <Link to="/subject/math" className="btn btn-gold">ابدأ الآن <Icon name="arrow" size={18} /></Link>
              <Link to="/booking" className="btn btn-outline-light">احجز حصة في السنتر</Link>
            </div>
            <div className="hero-stats">
              <div><b className="num">12,480</b><span>طالب مسجل</span></div>
              <div><b className="num">96%</b><span>نسبة رضا الطلبة</span></div>
              <div><b className="num">1,240</b><span>سؤال تفاعلي</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="mock-card mock-main">
              <div className="mock-thumb">
                <span className="play-dot"><Icon name="play" size={22} style={{ color: '#0C1D3D' }} /></span>
              </div>
              <div className="mock-row">
                <span className="mock-avatar" />
                <div style={{ flex: 1 }}>
                  <div className="mock-bar" style={{ width: '62%' }} />
                  <div className="mock-bar" style={{ width: '38%', marginTop: 7, height: 6 }} />
                </div>
              </div>
            </div>
            <div className="mock-card mock-float">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="ring"><i>78%</i></div>
                <div>
                  <b style={{ fontSize: 14 }}>تقدم الباب الأول</b>
                  <div className="small muted">٤ دروس من أصل ٦</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="subjects">
        <div className="wrap">
          <div className="head-row">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow"><Icon name="book" size={14} /> المواد الدراسية</span>
              <h2 className="h2">اختار مادتك وابدأ من أول باب</h2>
              <p className="lead">كل مادة مقسمة أبواب ودروس، وكل درس فيه فيديو وملخص وأسئلة بتصحح نفسها.</p>
            </div>
            <Link to="/quiz/math" className="btn btn-ghost btn-sm">جرّب اختبار سريع</Link>
          </div>
          <div className="grid grid-3">
            {subjects.map((s) => {
              const c = counts(s)
              return (
                <Link key={s.slug} to={`/subject/${s.slug}`} className="card subject-card">
                  <div className="subject-top">
                    <span className="subject-icon" style={{ background: s.soft, color: s.color }}><Icon name={s.icon} size={26} /></span>
                    <span className="chip">{c.chapters} أبواب</span>
                  </div>
                  <div className="subject-body">
                    <h3 className="h3">{s.name}</h3>
                    <p className="small muted">{s.tagline}</p>
                    <div className="subject-meta">
                      <span><Icon name="play" size={13} /> {c.lessons} درس</span>
                      <span><Icon name="target" size={13} /> {c.questions} سؤال</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section tight" style={{ background: '#fff', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow"><Icon name="users" size={14} /> فريق التدريس</span>
            <h2 className="h2">نخبة من مدرسي الثانوية</h2>
            <p className="lead">مدرسون بخبرة سنوات في تصحيح الامتحانات، وكل درس بيراجع قبل نشره.</p>
          </div>
          <div className="grid grid-3" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
            {teachers.map((t) => (
              <div key={t.id} className="card teacher-card">
                <div className="teacher-photo">{t.initials}</div>
                <h4>{t.name}</h4>
                <div className="sub">{t.subject} • {t.exp}</div>
                <div className="stars">
                  <Icon name="star" size={13} /> {t.rating} <span className="muted small">({t.students.toLocaleString('en-US')} طالب)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow"><Icon name="shield" size={14} /> آراء الطلبة</span>
            <h2 className="h2">ناس بدأت من نفس مكانك</h2>
          </div>
          <div className="grid grid-2">
            {testimonials.map((t) => (
              <div key={t.name} className="quote-card">
                <span className="quote-mark">”</span>
                <p>{t.text}</p>
                <div className="quote-who">
                  <span className="quote-avatar">{t.initials}</span>
                  <div>
                    <b style={{ fontSize: 14 }}>{t.name}</b>
                    <div className="small muted">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="band">
            <div className="band-inner">
              <div>
                <h3>احجز حصتك في السنتر من الموبايل</h3>
                <p>اختار المدرس واليوم والميعاد المتاح، وأكد في أقل من دقيقة.</p>
              </div>
              <Link to="/booking" className="btn btn-gold">احجز الآن <Icon name="calendar" size={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
