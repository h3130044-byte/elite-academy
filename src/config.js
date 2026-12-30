// Single place for the sales contact. Change the number here and every
// WhatsApp / phone link on the site follows.
//
// NOTE: this is a placeholder number for the public demo/portfolio build.
// The real number is set at hand-off for each client deployment.
export const SALES_WHATSAPP = '+201000000000'
export const SALES_DISPLAY = SALES_WHATSAPP

export const WA_MESSAGES = {
  landing: 'أهلاً أكاديمية النخبة، مهتم بباقة: صفحة هبوط — ممكن أعرف التفاصيل؟',
  site: 'أهلاً أكاديمية النخبة، مهتم بباقة: موقع تعريفي — ممكن أعرف التفاصيل؟',
  platform: 'أهلاً أكاديمية النخبة، مهتم بباقة: منصة تعليمية كاملة — ممكن أعرف التفاصيل؟'
}

export const waLink = (key) =>
  'https://wa.me/' + SALES_WHATSAPP.replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(WA_MESSAGES[key])
