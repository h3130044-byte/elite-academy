export const Icon = ({ name, size = 20, ...p }) => {
  const s = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', ...p }
  const paths = {
    math: <><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 8h8M8 12h3M8 16h3M15 12v4M13 14h4" /></>,
    physics: <><circle cx="12" cy="12" r="2.4" /><ellipse cx="12" cy="12" rx="9.5" ry="4" /><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" /></>,
    biology: <><path d="M5 20c0-8 5-14 14-15 1 9-5 15-14 15Z" /><path d="M5 20c3-4 6-7 10-9" /></>,
    play: <><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" /></>,
    arrow: <><path d="M19 12H5M11 18l-6-6 6-6" /></>,
    check: <><path d="M20 6 9 17l-5-5" /></>,
    star: <><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" fill="currentColor" stroke="none" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><circle cx="9" cy="8" r="3.4" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M17 5.2A3.4 3.4 0 0 1 17 12M18 14.4c2.2.6 3.6 2.4 3.6 5.6" /></>,
    chart: <><path d="M4 20V6M4 20h16" /><path d="M8 20v-6M13 20v-9M18 20v-4" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" /></>,
    target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>,
    shield: <><path d="M12 3l7.5 3v6c0 4.6-3.1 8.2-7.5 9-4.4-.8-7.5-4.4-7.5-9V6L12 3Z" /><path d="m9 12 2 2 4-4" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="M6 6l12 12M18 6 6 18" /></>,
    phone: <><path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6L16.5 12l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 6.2 2 2 0 0 1 6 4Z" /></>,
    whatsapp: <><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" /><path d="M8.5 9.2c0 3 2.3 5.3 5.3 5.3.6 0 1.2-.6 1.2-1.2l-1.6-.7-.8.8c-1.2-.4-2.2-1.4-2.6-2.6l.8-.8-.7-1.6c-.6 0-1.6.2-1.6 1.2Z" fill="currentColor" stroke="none" /></>,
    calendar: <><rect x="3.5" y="5" width="17" height="16" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17" /></>,
    pin: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
    spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></>
  }
  return <svg {...s}>{paths[name] || paths.spark}</svg>
}

export const Logo = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2.6 20 6v6.1c0 4.9-3.3 8.7-8 9.5-4.7-.8-8-4.6-8-9.5V6l8-3.4Z" fill="url(#g1)" />
    <path d="m12 7.2 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5L12 7.2Z" fill="#071126" />
    <defs><linearGradient id="g1" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#F0CB86" /><stop offset="1" stopColor="#C8963E" /></linearGradient></defs>
  </svg>
)
