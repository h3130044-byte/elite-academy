import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { subjectById, subjects } from '../data'

const pick6 = (subject) => {
  const all = subject.chapters.flatMap((c) => c.lessons.flatMap((l) => l.questions.map((q) => ({ ...q, lesson: l.title }))))
  return all.slice(0, 6)
}

export default function QuizPage() {
  const { slug } = useParams()
  const subject = subjectById(slug) || subjects[0]
  const quiz = pick6(subject)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [done, setDone] = useState(false)
  const [secs, setSecs] = useState(0)

  useEffect(() => {
    if (done) return
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [done])

  const choose = (oi) => {
    const next = [...answers]
    next[step] = oi
    setAnswers(next)
  }

  const nextQ = () => {
    if (step + 1 >= quiz.length) setDone(true)
    else setStep(step + 1)
  }

  const restart = () => { setStep(0); setAnswers([]); setDone(false); setSecs(0) }

  const score = quiz.reduce((a, q, i) => a + (answers[i] === q.correct ? 1 : 0), 0)
  const pct = Math.round((score / quiz.length) * 100)
  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link to="/">الرئيسية</Link> <span>/</span>
            <Link to={`/subject/${subject.slug}`}>{subject.name}</Link> <span>/</span>
            <span style={{ color: '#E3B463' }}>الاختبار الشامل</span>
          </div>
          <h1>اختبار {subject.name}</h1>
          <p>{quiz.length} أسئلة اختيار من متعدد — النتيجة والشرح بيظهروا بعد آخر سؤال.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="quiz-shell">
            {!done ? (
              <div className="card card-pad">
                <div className="quiz-top">
                  <span className="chip">سؤال {step + 1} من {quiz.length}</span>
                  <span className="timer"><Icon name="clock" size={15} /> {mm}:{ss}</span>
                </div>
                <div className="pbar" style={{ marginBottom: 20 }}><i style={{ width: `${((step) / quiz.length) * 100}%` }} /></div>

                <div className="q-text" style={{ fontSize: 17, marginBottom: 16 }}>{quiz[step].q}</div>
                <div className="opts">
                  {quiz[step].options.map((o, oi) => (
                    <button key={oi} className={'opt' + (answers[step] === oi ? ' pick' : '')} onClick={() => choose(oi)}>
                      <span className="k">{['أ', 'ب', 'ج', 'د'][oi]}</span>
                      <span>{o}</span>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
                  <button className="btn btn-navy" disabled={answers[step] === undefined} onClick={nextQ}>
                    {step + 1 === quiz.length ? 'إظهار النتيجة' : 'السؤال التالي'} <Icon name="arrow" size={17} />
                  </button>
                  <button className="btn btn-ghost" onClick={restart}>إعادة من الأول</button>
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="result">
                  <div className="score-ring" style={{ background: `conic-gradient(${pct >= 60 ? 'var(--teal)' : 'var(--gold)'} 0 ${pct}%, #EDF1F7 ${pct}% 100%)` }}>
                    <i>{pct}%</i>
                  </div>
                  <h2 className="h2">{pct >= 80 ? 'ممتاز! مستوى متقدم' : pct >= 60 ? 'كويس — محتاج تثبيت' : 'محتاج ترجع للدروس'}</h2>
                  <p className="lead" style={{ marginTop: 8 }}>
                    جاوبت {score} من {quiz.length} صح في {mm}:{ss}. راجع الشرح تحت لكل سؤال غلط.
                  </p>
                  <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18, flexWrap: 'wrap' }}>
                    <button className="btn btn-navy" onClick={restart}>حاول تاني</button>
                    <Link to={`/subject/${subject.slug}`} className="btn btn-ghost">ارجع للدروس</Link>
                  </div>
                  <div className="review">
                    {quiz.map((q, i) => {
                      const ok = answers[i] === q.correct
                      return (
                        <div key={i} className="q" style={{ borderColor: ok ? '#BFE7DF' : '#F3C9C9' }}>
                          <div className="q-head">
                            <span className="q-no" style={{ background: ok ? 'var(--teal)' : 'var(--danger)' }}>{ok ? '✓' : '✕'}</span>
                            <span className="q-text" style={{ fontSize: 14.5 }}>{q.q}</span>
                          </div>
                          <div className="explain"><b>الإجابة: {q.options[q.correct]} — </b>{q.explain}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
