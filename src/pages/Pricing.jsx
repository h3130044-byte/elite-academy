import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'
import { waLinks } from '../links'

const plans = [
  {
    key: 'landing',
    name: 'صفحة هبوط',
    price: '٤٬٠٠٠',
    unit: 'ج',
    tag: 'الأنسب للبداية',
    desc: 'صفحة واحدة سريعة تعرّف بمدرسينك وموادك وتحوّل الزائر لحجز أو رسالة واتساب.',
    features: [
      'صفحة واحدة بتصميم مخصص',
      'متوافقة بالكامل مع الموبايل',
      'زرار واتساب واتصال مباشر',
      'ربط الدومين والشهادة الأمنية',
      'تسليم في ٣–٤ أيام عمل',
      'مراجعة تعديلات لمدة أسبوع'
    ],
    time: '٣–٤ أيام',
    link: waLinks.landing
  },
  {
    key: 'site',
    name: 'موقع تعريفي',
    price: '١٢٬٠٠٠',
    unit: 'ج',
    tag: 'الأكثر طلبًا',
    desc: 'موقع كامل ٥–٧ صفحات يحمل اسم السنتر أو المدرس باحترافية، ويظهر في نتائج البحث.',
    features: [
      '٥–٧ صفحات كاملة المحتوى',
      'صفحة لكل مادة أو مدرس',
      'معرض صور وفيديوهات تعريفية',
      'نموذج تواصل + خريطة الوصول',
      'تحسين محركات البحث الأساسي',
      'لوحة إحصائيات الزيارات',
      'تسليم في ٧–١٠ أيام عمل'
    ],
    time: '٧–١٠ أيام',
    link: waLinks.site,
    featured: true
  },
  {
    key: 'platform',
    name: 'منصة تعليمية كاملة',
    price: '٢٥٬٠٠٠',
    unit: 'ج',
    tag: 'منصة باسمك',
    desc: 'منصة زي اللي بتشوفها دلوقتي، باسمك وبألوانك، فيها حسابات طلبة ومحتوى وحجوزات ومتابعة.',
    features: [
      'حسابات طلبة وتسجيل بالرقم',
      'أبواب ودروس وفيديوهات وملخصات',
      'بنك أسئلة تفاعلي بتصحيح فوري',
      'نظام حجز سنتر وإدارة مواعيد',
      'لوحة تحكم للمدرسين والإدارة',
      'تقرير متابعة لولي الأمر',
      'استضافة ودومين سنة أولى',
      'تدريب فريقك على الإدارة',
      'تسليم في ٣–٤ أسابيع'
    ],
    time: '٣–٤ أسابيع',
    link: waLinks.platform
  }
]

const compare = [
  ['عدد الصفحات', 'صفحة واحدة', '٥–٧ صفحات', 'غير محدود'],
  ['تصميم مخصص بألوانك', '✓', '✓', '✓'],
  ['زرار واتساب', '✓', '✓', '✓'],
  ['ربط الدومين', '✓', '✓', '✓'],
  ['لوحة تحكم', '—', 'إحصائيات', 'كاملة'],
  ['حسابات طلبة', '—', '—', '✓'],
  ['فيديوهات وملخصات', '—', '—', '✓'],
  ['بنك أسئلة تفاعلي', '—', '—', '✓'],
  ['نظام حجز', '—', '—', '✓'],
  ['متابعة ولي الأمر', '—', '—', '✓'],
  ['الاستضافة سنة أولى', '—', '✓', '✓']
]

const faqs = [
  { q: 'السعر ده نهائي ولا فيه مصاريف تانية؟', a: 'السعر بيغطي التصميم والتطوير والتسليم. المصاريف الخارجية زي الدومين (حوالي ٢٠٠–٤٠٠ جنيه في السنة) والاستضافة بعد السنة الأولى بتتحدد حسب الباقة، وبنكتبها لك بالتفصيل في العرض قبل ما نبدأ.' },
  { q: 'أنا مش فاهم في التكنولوجيا خالص، هعرف أدير المنصة؟', a: 'أيوه. بنسلّمك المنصة مع تدريب ساعة على الإدارة، وفيديوهات قصيرة لكل حاجة: إضافة درس، تعديل سعر، متابعة الطلبة. وأي تعديل بسيط بنعمله لك في أول شهر مجانًا.' },
  { q: 'المحتوى والفيديوهات مين بيجيبهم؟', a: 'المحتوى بتاعك إنت: بنحط دروسك وفيديوهاتك وملخصاتك، ولو معندكش محتوى جاهز بنساعدك في ترتيب المنهج وتقسيمه أبواب ودروس.' },
  { q: 'الدفع إزاي؟', a: 'دفعة مقدمة ٥٠٪ عند الاتفاق، والباقي عند التسليم والمراجعة. بنشتغل بعقد واضح فيه مواعيد التسليم وكل التعديلات المتفق عليها.' }
]

export default function Pricing() {
  return (
    <>
      <section className="page-head" style={{ paddingBottom: 54 }}>
        <div className="wrap">
          <div className="crumbs"><Link to="/">الرئيسية</Link> <span>/</span> <span style={{ color: '#E3B463' }}>الأسعار</span></div>
          <h1>منصتك التعليمية جاهزة باسمك</h1>
          <p>بنبني صفحات ومنصات للمدرسين والسناتر في مصر: تصميم احترافي، سرعة في الفتح على الموبايل، ودعم بعد التسليم. اختار الباقة اللي تناسبك وكلّمنا على واتساب.</p>
          <div className="hero-actions" style={{ marginTop: 22 }}>
            <a href={waLinks.platform} className="btn btn-gold" target="_blank" rel="noreferrer">اطلب عرض سعر <Icon name="whatsapp" size={18} /></a>
            <Link to="/" className="btn btn-outline-light">شوف المنصة كاملة</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pricing-grid grid" style={{ gap: 18 }}>
            {plans.map((p) => (
              <div key={p.key} className={'plan' + (p.featured ? ' featured' : '')}>
                <span className="plan-tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <div className="small muted" style={{ marginTop: 12 }}>يبدأ من</div>
                <div className="price">{p.price} <small>{p.unit}</small></div>
                <p className="small muted" style={{ lineHeight: 1.9 }}>{p.desc}</p>
                <ul className="plan-list">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <a href={p.link} target="_blank" rel="noreferrer" className={'btn btn-block ' + (p.featured ? 'btn-gold' : 'btn-navy')}>
                  اطلب دلوقتي <Icon name="whatsapp" size={17} />
                </a>
                <div className="small muted" style={{ textAlign: 'center', marginTop: 10 }}>مدة التنفيذ: {p.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" style={{ background: '#fff', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow"><Icon name="target" size={14} /> مقارنة سريعة</span>
            <h2 className="h2">إيه الفرق بين الباقات</h2>
          </div>
          <div className="tbl-scroll">
            <table className="compare">
              <thead>
                <tr><th>المميزات</th><th>صفحة هبوط</th><th>موقع تعريفي</th><th>منصة كاملة</th></tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row[0]}>
                    <td style={{ fontWeight: 800 }}>{row[0]}</td>
                    <td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow"><Icon name="shield" size={14} /> أسئلة متكررة</span>
            <h2 className="h2">قبل ما تطلب</h2>
          </div>
          {faqs.map((f) => (
            <details key={f.q} className="faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="band">
            <div className="band-inner">
              <div>
                <h3>جاهز تبدأ؟ ابعتلنا على واتساب</h3>
                <p>هنرد عليك في نفس اليوم بعرض سعر مكتوب ومدة تنفيذ واضحة.</p>
              </div>
              <a href={waLinks.site} target="_blank" rel="noreferrer" className="btn btn-gold">كلّمنا على واتساب <Icon name="whatsapp" size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
