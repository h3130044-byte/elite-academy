import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon, Logo } from './Icons'
import { academy } from '../data'

const links = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/subject/math', label: 'المواد' },
  { to: '/booking', label: 'حجز السنتر' },
  { to: '/pricing', label: 'الأسعار' },
  { to: '/dashboard', label: 'لوحة التحكم' }
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <Link to="/" className="logo">
            <span className="logo-mark"><Logo /></span>
            <span>
              أكاديمية النخبة
              <small>ELITE ACADEMY</small>
            </span>
          </Link>
          <nav className="nav-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-cta">
            <Link to="/subject/math" className="btn btn-gold btn-sm">ابدأ الآن</Link>
            <button className="nav-burger" onClick={() => setOpen((v) => !v)} aria-label="القائمة">
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
          ))}
          <Link to="/my-bookings">حجوزاتي</Link>
          <Link to="/manage">إدارة الحجوزات</Link>
        </div>
      )}
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo">
              <span className="logo-mark"><Logo /></span>
              <span>أكاديمية النخبة<small>ELITE ACADEMY</small></span>
            </div>
            <p className="small" style={{ marginTop: 14, maxWidth: '38ch', lineHeight: 1.9 }}>
              منصة تعليمية متكاملة لطلاب الثانوية العامة والأزهر: شرح مصور، ملخصات، بنك أسئلة تفاعلي، وحجز مباشر مع نخبة المدرسين.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
              <span className="chip gold"><Icon name="shield" size={14} /> محتوى مراجع</span>
              <span className="chip gold"><Icon name="clock" size={14} /> متابعة أسبوعية</span>
            </div>
          </div>
          <div>
            <h5>المنصة</h5>
            <Link to="/subject/math">الرياضيات</Link>
            <Link to="/subject/physics">الفيزياء</Link>
            <Link to="/subject/biology">الأحياء</Link>
            <Link to="/quiz/math">اختبار تجريبي</Link>
          </div>
          <div>
            <h5>تواصل معنا</h5>
            <a href={`tel:${academy.phone}`}><Icon name="phone" size={14} /> {academy.phone}</a>
            <span className="small" style={{ display: 'block', padding: '5px 0' }}><Icon name="pin" size={14} /> {academy.address}</span>
            <Link to="/booking">حجز موعد في السنتر</Link>
            <Link to="/manage">لوحة إدارة الحجوزات</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 أكاديمية النخبة. جميع الحقوق محفوظة.</span>
          <span>الدفع الآمن • دعم فني من ٩ ص إلى ٩ م</span>
        </div>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  )
}
