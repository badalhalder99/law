/* ===========================================================================
   data/offices.js — structure only. City names, addresses and hour notes are
   prose and live in i18n under `offices.<id>.*`.

   `days` uses JS getDay(): 0 = Sunday … 6 = Saturday. The Gulf working week
   runs Monday–Friday since 2022, but the Dubai desk keeps a Saturday morning
   for Gulf clients, which is why "open now" is computed per office rather
   than assumed.
   =========================================================================== */

export const offices = [
  {
    id: 'dubai',
    hq: true,
    country: 'ae',
    tz: 'Asia/Dubai',
    phone: '+971 4 401 9280',
    fax: '+971 4 401 9281',
    email: 'dubai@meridian.legal',
    hours: [
      { days: [1, 2, 3, 4, 5], open: '09:00', close: '18:00' },
      { days: [6], open: '10:00', close: '13:00' },
    ],
    geo: { lat: 25.2115, lng: 55.2795 },
    bars: ['difc', 'dubai'],
    img: 'office-dubai.webp',
    since: 2009,
  },
  {
    id: 'paris',
    country: 'fr',
    tz: 'Europe/Paris',
    phone: '+33 1 84 88 21 40',
    email: 'paris@meridian.legal',
    hours: [{ days: [1, 2, 3, 4, 5], open: '09:00', close: '19:00' }],
    geo: { lat: 48.8698, lng: 2.3075 },
    bars: ['paris'],
    img: 'office-paris.webp',
    since: 2004,
  },
  {
    id: 'casablanca',
    country: 'ma',
    tz: 'Africa/Casablanca',
    phone: '+212 5 20 42 18 60',
    email: 'casablanca@meridian.legal',
    hours: [{ days: [1, 2, 3, 4, 5], open: '08:30', close: '18:30' }],
    geo: { lat: 33.6011, lng: -7.6295 },
    bars: ['casa'],
    img: 'office-casablanca.webp',
    since: 2016,
  },
];

export const officeById = (id) => offices.find((o) => o.id === id);
export const hqOffice = () => offices.find((o) => o.hq) || offices[0];

/**
 * "Open now" per office, computed in the office's own timezone rather than
 * the visitor's — a Paris client checking the Dubai desk at 08:00 CET needs
 * Dubai's clock, not their own.
 */
export function isOpenNow(office, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: office.tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const toMin = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };
  const block = office.hours.find((h) => h.days.includes(dayIndex));
  if (!block) return { open: false, block: null };
  return {
    open: minutes >= toMin(block.open) && minutes < toMin(block.close),
    block,
  };
}
