// Site content. Edit this file to update bios, photos, shows, stage plot, etc.

export const name = 'Samurai Test Drive'
export const email = 'samuraitestdrive@gmail.com'
export const instagramUrl = 'https://www.instagram.com/samuraitestdrive/'
export const instagramHandle = '@samuraitestdrive'
export const siteUrl = 'https://samuritestdrive.band'
export const defaultEventImage = '/photos/keegannelson_samuraitestdrive-5.webp'

export const shortBio =
  "Samurai Test Drive is a five-piece jazz fusion band based out of Athens, GA. Taking inspiration from artists like Casiopea, Return to Forever, Lettuce, and Jaco Pastorius, they revive the almost-forgotten sound of '80s jazz fusion."

export const longBio = [
  'Samurai Test Drive is a five-piece jazz fusion band based out of Athens, GA. Taking inspiration from artists like Casiopea, Return to Forever, Lettuce, and Jaco Pastorius, they captivate audiences with a stylish and infectious sound that you can’t help but groove along to.',
  'The band is made up of Ashton Rugh on drums, Jason Angelich on guitar, Joseph Key on bass, Lincoln Ledet on keys, and Marc Luliucci on saxophone. Together, they create a jazzy but danceable sound that leaves you on the edge of your seat.',
]

export const videos = ['JNIBdSQBqc0', 'E3-uRS1rp0Y', '_RLv0wGiZJo']

// Photos shown in the About section.
// Drop image files in /public/photos/ and reference them by /photos/filename.webp.
// Leave the array empty to hide the grid entirely.
// To re-compress new additions to WebP, run: node scripts/convert-to-webp.mjs
// Credit: photos by Keegan Nelson.
export const photos = [
  { src: '/photos/keegannelson_samuraitestdrive-5.webp', alt: 'Samurai Test Drive — live' },
  { src: '/photos/keegannelson_samuraitestdrive-11.webp', alt: 'Samurai Test Drive — live' },
  { src: '/photos/keegannelson_samuraitestdrive-20.webp', alt: 'Samurai Test Drive — live' },
  { src: '/photos/keegannelson_samuraitestdrive-21.webp', alt: 'Samurai Test Drive — live' },
  { src: '/photos/keegannelson_samuraitestdrive-24.webp', alt: 'Samurai Test Drive — live' },
  { src: '/photos/693466821_17863788894685736_3091505192127098172_n.webp', alt: 'Samurai Test Drive — live' },
]

// All upcoming shows. The calendar reads from here, and the home-page flier
// auto-selects the earliest upcoming event.
//
// Optional fields:
//   poster:  '/posters/yourfile.webp' — drop the image file in /public/posters/.
//                                       When set, the poster is shown in the flier.
//   support: '...'                    — leave as '' (or omit) if headlining alone.
//   supportLink: { text, url }        — links the part of `support` matching `text`.
//   tickets: ''                       — leave empty when ticketing isn't live yet;
//                                       the UI swaps "Get Tickets" → "More info soon".
export const events = [
  {
    date: '2026-06-26',
    time: '12:00 AM',
    doors: '9:00 PM',
    venue: 'Live Wire',
    city: 'Athens, GA',
    support: 'with Frute',
    price: 'Athfest Club Crawl Pass',
    tickets: 'https://www.ticketsignup.io/TicketEvent/AthFest2026',
    poster: '/posters/athfest-2026.webp',
  },
  {
    date: '2026-07-23',
    time: '9:30 PM',
    doors: '7:00 PM',
    venue: 'Nowhere Bar',
    city: 'Athens, GA',
    support: 'with Kirkos',
    price: 'TBD',
    tickets: '',
    poster: '/posters/kirkos-2026-07-23.webp',
  },
  {
    date: '2026-08-03',
    time: '9:30 PM',
    doors: '8:30 PM',
    venue: 'Nowhere Bar',
    city: 'Athens, GA',
    support: 'with The While and Argo and the Violet Queens',
    price: '$10 at the door',
    tickets: '',
    poster: '/posters/argo.webp',
  },
  {
    date: '2026-08-17',
    time: '7:00 PM',
    doors: '6:30 PM',
    venue: 'Normaltown Brewing Co.',
    city: 'Athens, GA',
    support: 'Open mic',
    price: 'Free',
    tickets: '',
  },
  {
    date: '2026-09-10',
    time: '8:00 PM',
    doors: 'TBD',
    venue: 'Flicker Theatre & Bar',
    city: 'Athens, GA',
    support: 'Support TBD',
    price: 'TBD',
    tickets: '',
  },
  {
    date: '2026-09-11',
    time: '7:00 PM',
    doors: '6:00 PM',
    venue: "Hendershot's",
    city: 'Athens, GA',
    support:
      'Catalyst Showcase — with Quentin Love, UseYourWords, Little Mae, Almost Always, and The Midknighters',
    price: '$10 at the door',
    tickets: '',
    poster: '/posters/catalyst-showcase-2026-09-11.webp',
  },
  {
    date: '2026-09-24',
    time: '9:00 PM',
    doors: '8:00 PM',
    venue: 'Flicker Theatre & Bar',
    city: 'Athens, GA',
    support: 'with Organically Programmed and Ben Hackett',
    price: '$10',
    tickets:
      'https://flickertheatre.freshtix.com/events/organically-programmed--samurai-test-drive--ben-hackett',
    poster: '/posters/flicker-2026-09-24.webp',
  },
  {
    date: '2026-10-28',
    time: 'TBD',
    doors: 'TBD',
    venue: 'Normal Bar',
    city: 'Athens, GA',
    support: '',
    price: 'TBD',
    tickets: '',
  },
  {
    date: '2026-12-09',
    time: '8:30 PM',
    doors: '7:30 PM',
    venue: 'Nowhere Bar',
    city: 'Athens, GA',
    support: 'with Dan Miller Trio and StageHand',
    price: '$10 at the door',
    tickets: '',
    poster: '/posters/nowhere-bar-2026-12-09.webp',
  },
  {
    date: '2027-01-23',
    time: '7:00 PM – 9:00 PM',
    doors: 'TBD',
    venue: 'Athentic Brewing Co.',
    city: 'Athens, GA',
    support: '',
    price: 'TBD',
    tickets: '',
  },
  {
    date: '2027-01-28',
    time: 'TBD',
    doors: 'TBD',
    venue: 'The Roadhouse',
    city: 'Athens, GA',
    support: '',
    price: 'TBD',
    tickets: '',
  },
  {
    date: '2027-02-13',
    time: 'TBD',
    doors: 'TBD',
    venue: 'Live Wire',
    city: 'Athens, GA',
    support: 'Opening for Cam and his Dam Jam Band',
    supportLink: {
      text: 'Cam and his Dam Jam Band',
      url: 'https://www.instagram.com/cdjband/',
    },
    price: 'TBD',
    tickets: '',
  },
  {
    date: '2027-02-18',
    time: 'TBD',
    doors: 'TBD',
    venue: 'Live Wire',
    city: 'Athens, GA',
    support: 'Opening for ISTA',
    supportLink: { text: 'ISTA', url: 'https://www.instagram.com/istasounds/' },
    price: 'TBD',
    tickets: '',
  },
  {
    date: '2027-02-20',
    time: 'TBD',
    doors: 'TBD',
    venue: 'The Roadhouse',
    city: 'Athens, GA',
    support: '',
    price: 'TBD',
    tickets: '',
  },
]

// Helper: format ISO date to a long human string.
export function formatLongDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// All events on/after today, in chronological order.
export function getUpcomingShows(today = new Date()) {
  const todayIso = today.toISOString().slice(0, 10)
  return events.filter((e) => e.date >= todayIso)
}

// "JUL 10" style.
export function formatShortDate(iso) {
  const d = new Date(iso + 'T00:00:00')
  const m = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  return `${m} ${d.getDate()}`
}

// Parse "9:00 PM" → { h: 21, m: 0 }, "TBD" → null
function parseTime(timeStr) {
  if (!timeStr || timeStr === 'TBD') return null
  const m = timeStr.match(/^(\d+):(\d+)\s*(AM|PM)$/i)
  if (!m) return null
  let h = parseInt(m[1], 10)
  const min = parseInt(m[2], 10)
  const isPM = m[3].toUpperCase() === 'PM'
  if (isPM && h !== 12) h += 12
  if (!isPM && h === 12) h = 0
  return { h, m: min }
}

// Add `addH` hours to a date/time, rolling the date across midnight.
// Returns { date: 'YYYY-MM-DD', h, m }.
function addHours(dateIso, h, m, addH) {
  const total = h * 60 + m + addH * 60
  const dayShift = Math.floor(total / (24 * 60))
  const mins = ((total % (24 * 60)) + 24 * 60) % (24 * 60)
  let date = dateIso
  if (dayShift !== 0) {
    const dt = new Date(dateIso + 'T00:00:00Z')
    dt.setUTCDate(dt.getUTCDate() + dayShift)
    date = dt.toISOString().slice(0, 10)
  }
  return { date, h: Math.floor(mins / 60), m: mins % 60 }
}

// Extract a numeric price from a free-text price string, e.g. "$10 at the
// door" → "10". Returns null when no dollar amount is present.
function parsePrice(priceStr) {
  const m = (priceStr || '').match(/\$\s*(\d+(?:\.\d{1,2})?)/)
  return m ? m[1] : null
}

// UTC offset for US Eastern Time on a given date: '-04:00' during daylight
// time (second Sunday of March up to the first Sunday of November), else
// '-05:00'.
function easternOffset(dateIso) {
  const [y, mo, d] = dateIso.split('-').map(Number)
  const nthSunday = (month, n) => {
    const firstDow = new Date(Date.UTC(y, month - 1, 1)).getUTCDay()
    return 1 + ((7 - firstDow) % 7) + (n - 1) * 7
  }
  const afterStart = mo > 3 || (mo === 3 && d >= nthSunday(3, 2))
  const beforeEnd = mo < 11 || (mo === 11 && d < nthSunday(11, 1))
  return afterStart && beforeEnd ? '-04:00' : '-05:00'
}

// Build a Schema.org MusicEvent suitable for Google rich results.
// https://developers.google.com/search/docs/appearance/structured-data/event
export function eventSchema(event) {
  const hasVenue = event.venue && event.venue !== 'TBD'
  // Use the door time (when the audience arrives) for the schema's startDate,
  // and the date verbatim from the data — no day-shifting.
  // Fall back to the show time when doors are TBD, then to 8 PM.
  // Athens, GA is Eastern Time. `time` may be a range: "7:00 PM – 9:00 PM".
  const [showStart, showEnd] = (event.time || '').split('–').map((s) => s.trim())
  const t = parseTime(event.doors) ?? parseTime(showStart)
  const startH = t ? t.h : 20
  const startM = t ? t.m : 0
  const hh = String(startH).padStart(2, '0')
  const mm = String(startM).padStart(2, '0')
  const startDate = `${event.date}T${hh}:${mm}:00${easternOffset(event.date)}`

  // Use the listed end time, or estimate 3 hours so Google has an endDate.
  // Either way, roll past midnight when needed.
  const endT = parseTime(showEnd)
  let hours = 3
  if (endT) {
    hours = endT.h - startH + (endT.m - startM) / 60
    if (hours <= 0) hours += 24
  }
  const end = addHours(event.date, startH, startM, hours)
  const endDate = `${end.date}T${String(end.h).padStart(2, '0')}:${String(end.m).padStart(2, '0')}:00${easternOffset(end.date)}`

  const price = parsePrice(event.price)

  const [locality = '', region = ''] = (event.city || '').split(',').map((s) => s.trim())
  const address = locality || region
    ? {
        '@type': 'PostalAddress',
        addressLocality: locality,
        addressRegion: region,
        addressCountry: 'US',
      }
    : undefined

  const image = event.poster ? siteUrl + event.poster : siteUrl + defaultEventImage

  return {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: `${name}${hasVenue ? ` at ${event.venue}` : ''}`,
    description: `${name} performing live${hasVenue ? ` at ${event.venue}` : ''}${event.city ? ` in ${event.city}` : ''}.`,
    startDate,
    endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'MusicVenue',
      name: hasVenue ? event.venue : 'TBA',
      ...(address ? { address } : {}),
    },
    performer: {
      '@type': 'MusicGroup',
      name,
      url: siteUrl,
    },
    organizer: {
      '@type': 'MusicGroup',
      name,
      url: siteUrl,
    },
    image,
    // Always emit an offer so Google has the field. Falls back to the band
    // site when ticketing isn't live yet, and includes a price when one is
    // listed (e.g. "$10 at the door").
    offers: {
      '@type': 'Offer',
      url: event.tickets || siteUrl,
      availability: 'https://schema.org/InStock',
      validFrom: `${event.date}T00:00:00${easternOffset(event.date)}`,
      ...(price ? { price, priceCurrency: 'USD' } : {}),
    },
  }
}

// Stage plot — laid out on a 6-column, 2-row grid so the front row (2 items)
// can sit centered between the back row (3 items).
//
//   [ Keys ][ Drums ][ Bass ]      ← back
//      [ Guitar ][ Sax ]            ← front
export const stagePlot = [
  { label: 'Keys', sub: 'DI (mono)', gridColumn: '1 / 3', gridRow: 1 },
  { label: 'Drums', sub: 'Standard kit + talking mic', gridColumn: '3 / 5', gridRow: 1 },
  { label: 'Bass', sub: 'DI', gridColumn: '5 / 7', gridRow: 1 },
  { label: 'Guitar', sub: 'SM57', gridColumn: '2 / 4', gridRow: 2 },
  { label: 'Sax', sub: 'SM57', gridColumn: '4 / 6', gridRow: 2 },
]

export const inputList = [
  { ch: 1, source: 'Kick', mic: 'Beta 52' },
  { ch: 2, source: 'Snare', mic: 'SM57' },
  { ch: 3, source: 'Overhead L', mic: 'Condenser' },
  { ch: 4, source: 'Overhead R', mic: 'Condenser' },
  { ch: 5, source: 'Bass', mic: 'DI' },
  { ch: 6, source: 'Keys', mic: 'DI (mono)' },
  { ch: 7, source: 'Guitar', mic: 'SM57' },
  { ch: 8, source: 'Sax', mic: 'SM57' },
  { ch: 9, source: 'Hot Mic (Drums)', mic: 'SM58 — talkback' },
]
