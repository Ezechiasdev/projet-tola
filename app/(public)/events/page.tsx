'use client'

import Link from 'next/link'
import { useState } from 'react'

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const filters = ['All Events', 'Competitions', 'Workshops', 'Summits', 'Online', 'In-person']

const events = [
  {
    id: 1,
    day: '15', month: 'May',
    type: 'online' as const,
    category: 'Workshop',
    title: 'Mastering Public Speaking — Beginner Bootcamp',
    time: '10:00 AM – 1:00 PM GMT',
    location: 'Zoom / Online',
    price: 'Free', unit: '/ ticket',
    btnGold: false,
    imgBg: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)',
  },
  {
    id: 2,
    day: '22', month: 'May',
    type: 'presential' as const,
    category: 'Summit',
    title: 'TOLA Youth Leadership Summit — Dakar Edition',
    time: 'All day · 9:00 AM – 6:00 PM',
    location: 'Dakar, Sénégal',
    price: '25,000', unit: 'FCFA',
    btnGold: false,
    imgBg: 'linear-gradient(135deg,#C9922A,#E8A83A)',
  },
  {
    id: 3,
    day: '06', month: 'Jun',
    type: 'hybrid' as const,
    category: 'Competition',
    title: 'National Oratory Championship — Bénin',
    time: '8:00 AM – 5:00 PM',
    location: 'Cotonou + Live Stream',
    price: 'Free', unit: '/ entry',
    btnGold: false,
    imgBg: 'linear-gradient(135deg,#101E4A,#1A2B6B)',
  },
  {
    id: 4,
    day: '14', month: 'Jun',
    type: 'presential' as const,
    category: 'Competition',
    title: 'Grand Prix TOLA 2025 — World Finals',
    time: 'June 14–18, 2025',
    location: 'Cotonou, Bénin',
    price: 'Free', unit: '/ qualified',
    btnGold: true,
    imgBg: 'linear-gradient(135deg,#2D4A9C,#1A2B6B)',
  },
  {
    id: 5,
    day: '28', month: 'Jun',
    type: 'online' as const,
    category: 'Workshop',
    title: 'Storytelling for Leaders — Advanced Masterclass',
    time: '3:00 PM – 6:00 PM GMT',
    location: 'Online — TOLA Platform',
    price: '$29', unit: '/ seat',
    btnGold: false,
    imgBg: 'linear-gradient(135deg,#C9922A,#101E4A)',
  },
  {
    id: 6,
    day: '10', month: 'Jul',
    type: 'hybrid' as const,
    category: 'Summit',
    title: 'Pan-African Youth Voice Summit 2025',
    time: 'July 10–12, 2025',
    location: 'Abidjan + Online',
    price: '50,000', unit: 'FCFA',
    btnGold: false,
    imgBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)',
  },
]

type EventType = 'online' | 'presential' | 'hybrid'

const typeBadge: Record<EventType, { label: string; className: string }> = {
  online:      { label: 'Online',     className: 'bg-[rgba(16,140,90,0.15)] text-[#0E7A50]' },
  presential:  { label: 'In-person',  className: 'bg-[rgba(26,43,107,0.12)] text-navy' },
  hybrid:      { label: 'Hybrid',     className: 'bg-[rgba(201,146,42,0.15)] text-[#8a6010]' },
}

const calDays = [
  [null, null, 1,  2,  3,  4,  5 ],
  [6,   7,    8,  9,  10, 11, 12],
  [13,  14,   15, 16, 17, 18, 19],
  [20,  21,   22, 23, 24, 25, 26],
  [27,  28,   29, 30, 31, null, null],
]

const upcomingList = [
  {
    day: '15', month: 'May',
    title: 'Public Speaking Bootcamp',
    meta: 'Online · 10:00 AM – 1:00 PM GMT',
    badge: 'Online',
    badgeStyle: { background: 'rgba(16,140,90,0.12)', color: '#0E7A50' },
    borderColor: '#C9922A',
  },
  {
    day: '22', month: 'May',
    title: 'Youth Leadership Summit — Dakar',
    meta: 'Dakar, Sénégal · All day',
    badge: 'In-person',
    badgeStyle: { background: 'rgba(26,43,107,0.1)', color: '#1A2B6B' },
    borderColor: '#1A2B6B',
  },
  {
    day: '06', month: 'Jun',
    title: 'National Championship — Bénin',
    meta: 'Cotonou · 8:00 AM – 5:00 PM',
    badge: 'Hybrid',
    badgeStyle: { background: 'rgba(201,146,42,0.12)', color: '#8a6010' },
    borderColor: '#C9922A',
  },
  {
    day: '14', month: 'Jun',
    title: 'Grand Prix TOLA 2025 — World Finals',
    meta: 'Cotonou, Bénin · June 14–18',
    badge: 'In-person',
    badgeStyle: { background: 'rgba(26,43,107,0.1)', color: '#1A2B6B' },
    borderColor: '#C9922A',
  },
]

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero({ active, onChange }: { active: string; onChange: (f: string) => void }) {
  return (
    <section className="relative overflow-hidden px-8 py-[52px] text-center bg-navy">
      <div
        className="pointer-events-none absolute -top-[60px] -right-[60px] w-[220px] h-[220px] rounded-full"
        style={{ border: '35px solid rgba(201,146,42,0.08)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 w-[160px] h-[160px] rounded-full"
        style={{ border: '28px solid rgba(255,255,255,0.04)' }}
      />
      <div className="relative z-10">
        <span
          className="inline-block text-[10px] font-semibold tracking-[2px] uppercase px-3.5 py-1 rounded-[20px] mb-4 text-gold-light"
          style={{ border: '1px solid rgba(201,146,42,0.5)' }}
        >
          Upcoming Events
        </span>
        <h1 className="text-[30px] font-extrabold text-white mb-2.5">
          Events &amp; <span className="text-gold-light">Competitions</span>
        </h1>
        <p className="text-[13px] max-w-[440px] mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
          Discover summits, workshops, and international competitions happening across the TOLA
          network.
        </p>
        <div className="flex gap-2 justify-center flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => onChange(f)}
              className={`px-4 py-1.5 rounded-[20px] text-[12px] font-medium transition-colors ${
                active === f
                  ? 'bg-gold border-gold text-white'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{
                border: active === f ? '1px solid #C9922A' : '1px solid rgba(255,255,255,0.25)',
                background: active === f ? '#C9922A' : 'transparent',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FEATURED EVENT
───────────────────────────────────────── */
function FeaturedEvent() {
  return (
    <section className="bg-white px-8 py-9">
      <p className="text-[10px] font-semibold text-gold uppercase tracking-[2.5px] mb-1.5">
        Featured Event
      </p>
      <h2 className="text-[20px] font-extrabold text-navy mb-5">Don't Miss This</h2>

      <div
        className="bg-navy rounded-[12px] overflow-hidden grid"
        style={{ gridTemplateColumns: '1.2fr 1fr' }}
      >
        {/* Image */}
        <div
          className="h-[260px] flex items-center justify-center relative"
          style={{ background: 'linear-gradient(135deg,#2D4A9C,#1A2B6B)' }}
        >
          <span
            className="absolute top-4 left-4 bg-gold text-white text-[10px] font-bold px-3 py-1 rounded-[20px] uppercase tracking-[1px]"
          >
            Featured
          </span>
          <span className="text-[11px] uppercase tracking-[1px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Event Visual
          </span>
        </div>

        {/* Content */}
        <div className="px-6 py-7 flex flex-col justify-center">
          <p className="text-[10px] font-semibold text-gold-light uppercase tracking-[2px] mb-2">
            International Competition
          </p>
          <h3 className="text-[18px] font-extrabold text-white leading-[1.3] mb-2.5">
            Grand Prix TOLA 2025 — World Finals
          </h3>
          <p className="text-[12px] leading-[1.7] mb-[18px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
            The most prestigious oratory competition for youth worldwide. Represent your country
            and compete on the world stage.
          </p>

          <div className="flex flex-col gap-1.5 mb-[18px]">
            {[
              { icon: '📅', text: 'June 14–18, 2025' },
              { icon: '📍', text: 'Cotonou, Bénin + Live Stream' },
              { icon: '👥', text: '500+ participants expected' },
              { icon: '🌍', text: 'Open to 50+ countries' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
                <span className="text-gold-light">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Link
              href="/contests"
              className="px-5 py-2 bg-gold text-white text-[12px] font-semibold rounded-[6px] hover:bg-gold-light transition-colors"
            >
              Register Now
            </Link>
            <button
              className="px-5 py-2 text-[12px] font-medium rounded-[6px] text-white transition-colors"
              style={{ border: '1.5px solid rgba(255,255,255,0.3)', background: 'transparent' }}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   EVENT CARD
───────────────────────────────────────── */
function EventCard({ event }: { event: typeof events[0] }) {
  const badge = typeBadge[event.type]
  return (
    <div className="bg-white rounded-[10px] overflow-hidden" style={{ border: '0.5px solid #E2E8F0' }}>
      {/* Image */}
      <div
        className="h-[100px] flex items-center justify-center relative"
        style={{ background: event.imgBg }}
      >
        {/* Date badge */}
        <div className="absolute top-2.5 left-2.5 bg-white rounded-[6px] px-2 py-1 text-center">
          <div className="text-[14px] font-extrabold text-navy leading-none">{event.day}</div>
          <div className="text-[9px] font-medium text-muted uppercase">{event.month}</div>
        </div>
        {/* Type badge */}
        <span className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-[20px] text-[9px] font-bold uppercase ${badge.className}`}>
          {badge.label}
        </span>
        <span className="text-[9px] uppercase tracking-[1px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Event Image
        </span>
      </div>

      {/* Body */}
      <div className="px-3.5 py-3.5">
        <p className="text-[9px] font-semibold text-gold uppercase tracking-[1.5px] mb-1">{event.category}</p>
        <h3 className="text-[13px] font-bold text-navy leading-[1.3] mb-1.5">{event.title}</h3>
        <p className="text-[11px] text-muted mb-1 flex items-center gap-1.5">
          <span>🕐</span> {event.time}
        </p>
        <p className="text-[11px] text-muted flex items-center gap-1.5">
          <span>📍</span> {event.location}
        </p>
      </div>

      {/* Footer */}
      <div
        className="px-3.5 py-2.5 flex justify-between items-center"
        style={{ borderTop: '0.5px solid #E8ECF4' }}
      >
        <span className="text-[12px] font-bold text-navy">
          {event.price} <span className="text-[10px] font-normal text-muted">{event.unit}</span>
        </span>
        <button
          className="px-3.5 py-1.5 text-white text-[11px] font-semibold rounded-[5px] hover:opacity-90 transition-opacity"
          style={{ background: event.btnGold ? '#C9922A' : '#1A2B6B' }}
        >
          Register
        </button>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   CALENDAR
───────────────────────────────────────── */
function Calendar() {
  return (
    <section className="bg-white px-8 py-9">
      <p className="text-[10px] font-semibold text-gold uppercase tracking-[2.5px] mb-1.5">
        Schedule
      </p>
      <h2 className="text-[20px] font-extrabold text-navy mb-5">Event Calendar</h2>

      <div className="grid gap-6 items-start" style={{ gridTemplateColumns: '1fr 1.4fr' }}>
        {/* Mini calendar */}
        <div className="bg-tola-gray rounded-[10px] p-5">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[14px] font-bold text-navy">May 2025</span>
            <div className="flex gap-1.5">
              {['‹', '›'].map((ch) => (
                <button
                  key={ch}
                  className="w-[26px] h-[26px] rounded-[5px] bg-white flex items-center justify-center text-[12px] text-muted hover:text-navy transition-colors"
                  style={{ border: '0.5px solid #E2E8F0' }}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          {/* Day names */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
              <div key={d} className="text-[9px] font-semibold text-muted uppercase py-1">{d}</div>
            ))}
          </div>

          {/* Days grid */}
          {calDays.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1 text-center">
              {week.map((day, di) => {
                const isToday = day === 15
                const isEvent = day === 22
                const isEmpty = day === null
                return (
                  <div
                    key={di}
                    className={`text-[11px] p-1.5 rounded-[5px] cursor-pointer transition-colors ${
                      isEmpty
                        ? 'invisible'
                        : isToday
                        ? 'bg-navy text-white font-bold'
                        : isEvent
                        ? 'bg-gold text-white font-bold'
                        : 'text-navy hover:bg-navy/5'
                    }`}
                  >
                    {day}
                  </div>
                )
              })}
            </div>
          ))}

          {/* Legend */}
          <div className="flex gap-3 mt-3 flex-wrap">
            {[
              { color: '#1A2B6B', label: 'Today' },
              { color: '#C9922A', label: 'Event' },
              { color: '#E2E8F0', label: 'Available' },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5 text-[10px] text-muted">
                <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming list */}
        <div className="flex flex-col gap-2.5">
          {upcomingList.map((item) => (
            <div
              key={item.title}
              className="flex gap-3 items-center px-3.5 py-3 bg-tola-gray rounded-[8px]"
              style={{ borderLeft: `3px solid ${item.borderColor}` }}
            >
              <div className="text-center min-w-[36px]">
                <div className="text-[16px] font-extrabold text-navy leading-none">{item.day}</div>
                <div className="text-[9px] text-muted uppercase">{item.month}</div>
              </div>
              <div className="flex-1">
                <p className="text-[12px] font-bold text-navy mb-0.5">{item.title}</p>
                <p className="text-[10px] text-muted">{item.meta}</p>
              </div>
              <span
                className="px-2.5 py-1 rounded-[20px] text-[9px] font-semibold shrink-0"
                style={item.badgeStyle}
              >
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   NEWSLETTER
───────────────────────────────────────── */
function Newsletter() {
  return (
    <section className="bg-navy-dark px-8 py-9 text-center">
      <h2 className="text-[18px] font-extrabold text-white mb-2">Never Miss an Event</h2>
      <p className="text-[12px] mb-5" style={{ color: 'rgba(255,255,255,0.55)' }}>
        Subscribe to get notified of upcoming competitions, workshops and summits.
      </p>
      <div className="flex gap-2 max-w-[400px] mx-auto">
        <input
          type="email"
          placeholder="Your email address"
          className="flex-1 px-3.5 py-2.5 rounded-[7px] text-[12px] text-white outline-none"
          style={{
            border: '1px solid rgba(255,255,255,0.15)',
            background: 'rgba(255,255,255,0.07)',
          }}
        />
        <button className="px-5 py-2.5 bg-gold text-white text-[12px] font-bold rounded-[7px] whitespace-nowrap hover:bg-gold-light transition-colors">
          Subscribe
        </button>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState('All Events')

  return (
    <>
      <Hero active={activeFilter} onChange={setActiveFilter} />
      <FeaturedEvent />

      {/* Upcoming events grid */}
      <section className="bg-tola-gray px-8 py-9">
        <p className="text-[10px] font-semibold text-gold uppercase tracking-[2.5px] mb-1.5">
          Upcoming
        </p>
        <h2 className="text-[20px] font-extrabold text-navy mb-[18px]">All Events</h2>
        <div className="grid grid-cols-3 gap-4">
          {events.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>

      <Calendar />
      <Newsletter />
    </>
  )
}
