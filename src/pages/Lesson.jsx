import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { lessonById, chapterOfLesson, videoFor } from '../data'
import { useStored } from '../lib/storage'

export default function LessonPage() {
  const { id } = useParams()
  const info = chapterOfLesson(id)
  const lesson = lessonById(id) || (info && info.chapter.lessons[0])
  const [tab, setTab] = useState('explain')
  const [playing, setPlaying] = useState(false)
  const [picked, setPicked] = useState({})
  const [done, setDone] = useStored('elite_progress', [])
  if (!lesson || !info) return null

  const { subject, chapter } = info
  const vid = videoFor(lesson.id)
  const idx = chapter.lessons.findIndex((l) => l.id === lesson.id)
  const next = chapter.lessons[idx + 1]
  const isDone = done.includes(lesson.id)

  const pick = (qi, oi) => { if (picked[qi] === undefined) setPicked({ ...picked, [qi]: oi }) }

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link to="/">الرئيسية</Link> <span>/</span>
            <Link to={`/subject/${subject.slug}`}>{subject.name}</Link> <span>/</span>
            <span style={{ color: '#E3B463' }}>{chapter.title}</span>
          </div>
          <h1>{lesson.title}</h1>
          <p>{chapter.title} • {lesson.minutes} دقيقة • مستوى {lesson.level}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap lesson-grid">
          <div>
            <div className="video-shell">
              {playing ? (
                <iframe
                  src={`https://www.youtube.com/embed/${vid}?autoplay=1&rel=0`}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  className="video-poster"
                  onClick={() => setPlaying(true)}
                  style={{ backgroundImage: `url(https://i.ytimg.com/vi/${vid}/hqdefault.jpg)` }}
                  aria-label="تشغيل الفيديو"
                >
                  <span className="play-big"><Icon name="play" size={30} style={{ color: '#0C1D3D' }} /></span>
                  <span className="cap">شرح الدرس — {lesson.minutes} دقيقة</span>
                </button>
              )}
            </div>

            <div className="tabs">
              <button className={tab === 'explain' ? 'on' : ''} onClick={() => setTab('explain')}>الشرح</button>
              <button className={tab === 'summary' ? 'on' : ''} onClick={() => setTab('summary')}>الملخص</button>
              <button className={tab === 'questions' ? 'on' : ''} onClick={() => setTab('questions')}>أسئلة ({lesson.questions.length})</button>
            </div>

            {tab === 'explain' && (
              <div className="prose">
                <p>{lesson.intro}</p>
                <div className="note"><Icon name="spark" size={16} /> {lesson.tip}</div>
              </div>
            )}

            {tab === 'summary' && (
              <div className="prose">
                <h4>أهم النقاط</h4>
                <ul>{lesson.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <h4>خلاصة سريعة</h4>
                <p>{lesson.tip}</p>
              </div>
            )}

            {tab === 'questions' && (
              <div>
                {lesson.questions.map((qq, qi) => {
                  const sel = picked[qi]
                  const answered = sel !== undefined
                  return (
                    <div key={qi} className="q">
                      <div className="q-head">
                        <span className="q-no">{qi + 1}</span>
                        <span className="q-text">{qq.q}</span>
                      </div>
                      <div className="opts">
                        {qq.options.map((o, oi) => {
                          let cls = 'opt'
                          if (answered) {
                            if (oi === qq.correct) cls += ' right'
                            else if (oi === sel) cls += ' wrong'
                          }
                          return (
                            <button key={oi} className={cls} disabled={answered} onClick={() => pick(qi, oi)}>
                              <span className="k">{['أ', 'ب', 'ج', 'د'][oi]}</span>
                              <span>{o}</span>
                            </button>
                          )
                        })}
                      </div>
                      {answered && (
                        <div className="explain">
                          <b>{sel === qq.correct ? 'إجابة صحيحة — ' : 'الإجابة الصحيحة هي ' + qq.options[qq.correct] + ' — '}</b>
                          {qq.explain}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <aside className="sticky-side">
            <div className="card card-pad">
              <div className="small muted">الدرس الحالي</div>
              <b style={{ fontSize: 16, display: 'block', marginTop: 4 }}>{lesson.title}</b>
              <div className="small muted" style={{ marginTop: 6 }}>{lesson.minutes} دقيقة • {lesson.questions.length} أسئلة</div>
              <button
                className={isDone ? 'btn btn-ghost btn-block' : 'btn btn-gold btn-block'}
                style={{ marginTop: 16 }}
                onClick={() => setDone(isDone ? done.filter((d) => d !== lesson.id) : [...done, lesson.id])}
              >
                <Icon name="check" size={17} /> {isDone ? 'تم إنهاء الدرس' : 'علّم الدرس كمكتمل'}
              </button>
              {next ? (
                <Link to={`/lesson/${next.id}`} className="btn btn-navy btn-block" style={{ marginTop: 10 }}>
                  الدرس التالي: {next.title}
                </Link>
              ) : (
                <Link to={`/quiz/${subject.slug}`} className="btn btn-navy btn-block" style={{ marginTop: 10 }}>
                  ابدأ اختبار المادة
                </Link>
              )}
            </div>
            <div className="card card-pad" style={{ marginTop: 16 }}>
              <b style={{ fontSize: 15 }}>دروس الباب</b>
              <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
                {chapter.lessons.map((l, i) => (
                  <Link key={l.id} to={`/lesson/${l.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0' }}>
                    <span className="q-no" style={{ background: l.id === lesson.id ? 'var(--gold-2)' : '#E9EEF6', color: l.id === lesson.id ? '#231703' : '#5B6B87' }}>{i + 1}</span>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>{l.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
