'use client'

import Link from 'next/link'
import { useState } from 'react'

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const heroStats = [
  { num: '10,000+', lbl: 'Alumni worldwide' },
  { num: '4.9/5',   lbl: 'Average rating' },
  { num: '50+',     lbl: 'Countries' },
  { num: '98%',     lbl: 'Would recommend' },
]

const filters = [
  'All', 'Students', 'Alumni', 'Competition Winners',
  'Trainers', 'Partners', 'Africa', 'Europe', 'Americas',
]

const testimonials = [
  {
    initials: 'MB',
    avatarBg: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)',
    text: 'The leadership modules completely changed how I see myself. I went from follower to team leader in just 3 months of TOLA training.',
    name: 'Marie-Belle Nkosi',
    role: '🇸🇳 Dakar, Sénégal · Student',
    tags: [
      { label: 'Leadership', gold: false },
      { label: 'Alumni 2023', gold: true },
    ],
  },
  {
    initials: 'EP',
    avatarBg: 'linear-gradient(135deg,#C9922A,#E8A83A)',
    text: 'As a mentor on TOLA, I see students transform every cohort. The platform is thoughtfully built and the community is genuine and motivating.',
    name: 'Elias Papadopoulos',
    role: '🇬🇷 Athens, Greece · Mentor',
    tags: [
      { label: 'Trainer', gold: false },
      { label: 'Public Speaking', gold: false },
    ],
  },
  {
    initials: 'FD',
    avatarBg: 'linear-gradient(135deg,#101E4A,#1A2B6B)',
    text: "I participated in the Grand Prix and placed 2nd nationally. That experience opened doors I never imagined — internships, partnerships, and confidence.",
    name: 'Fatou Diallo',
    role: '🇬🇳 Conakry, Guinea · Competitor',
    tags: [
      { label: 'Competition', gold: false },
      { label: 'Finalist', gold: true },
    ],
  },
  {
    initials: 'KM',
    avatarBg: 'linear-gradient(135deg,#2D4A9C,#C9922A)',
    text: 'The online LMS is excellent. I could learn at my own pace from Montreal, and still feel connected to a global community of passionate speakers.',
    name: 'Kwame Mensah',
    role: '🇨🇦 Montreal, Canada · Student',
    tags: [
      { label: 'Online', gold: false },
      { label: 'LMS', gold: false },
    ],
  },
  {
    initials: 'SB',
    avatarBg: 'linear-gradient(135deg,#C9922A,#101E4A)',
    text: "TOLA's coaching sessions are world-class. My mentor helped me find my unique voice and style. I now coach others using the same techniques.",
    name: 'Sofia Bergström',
    role: '🇸🇪 Stockholm, Sweden · Coach',
    tags: [
      { label: 'Coaching', gold: false },
      { label: 'Alumni 2022', gold: true },
    ],
  },
  {
    initials: 'OT',
    avatarBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)',
    text: 'Our institution partnered with TOLA two years ago. The impact on our students has been remarkable — measurable improvement in communication skills.',
    name: 'Olivier Tchamba',
    role: '🇨🇲 Yaoundé, Cameroon · Partner',
    tags: [
      { label: 'Partner', gold: false },
      { label: 'Institution', gold: false },
    ],
  },
]

const videos = [
  {
    name: 'Amara Koné',
    role: 'Grand Prix Winner 2024',
    duration: '3:42',
    bg: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)',
  },
  {
    name: 'Marie-Belle Nkosi',
    role: 'Alumni — Dakar',
    duration: '2:18',
    bg: 'linear-gradient(135deg,#C9922A,#E8A83A)',
  },
  {
    name: 'Kwame Mensah',
    role: 'Online Student — Montreal',
    duration: '4:05',
    bg: 'linear-gradient(135deg,#101E4A,#C9922A)',
  },
]

/* ─────────────────────────────────────────
   STARS
───────────────────────────────────────── */
function Stars({ size = 14 }: { size?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ color: '#C9922A', fontSize: size }}>★</span>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero() {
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
          Real Stories
        </span>
        <h1 className="text-[30px] font-extrabold text-white mb-2.5">
          Voices That <span className="text-gold-light">Changed</span>
        </h1>
        <p
          className="text-[13px] max-w-[440px] mx-auto mb-7"
          style={{ color: 'rgba(255,255,255,0.65)' }}
        >
          Thousands of young leaders have transformed their lives through TOLA. Here are their
          stories.
        </p>

        {/* Stats row */}
        <div className="flex gap-8 justify-center">
          {heroStats.map((s) => (
            <div key={s.lbl} className="text-center">
              <div className="text-[26px] font-extrabold text-gold-light">{s.num}</div>
              <div
                className="text-[10px] uppercase tracking-[1px] mt-0.5"
                style={{ color: 'rgba(255,255,255,0.55)' }}
              >
                {s.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FEATURED TESTIMONIAL
───────────────────────────────────────── */
function FeaturedTestimonial() {
  return (
    <section className="bg-white px-8 py-10">
      <p className="text-[10px] font-semibold text-gold uppercase tracking-[2.5px] mb-1.5">
        Featured Story
      </p>
      <h2 className="text-[22px] font-extrabold text-navy mb-6">This Month's Spotlight</h2>

      <div
        className="bg-navy rounded-[14px] p-9 grid items-center gap-7"
        style={{ gridTemplateColumns: '1fr 1.6fr' }}
      >
        {/* Left — person */}
        <div className="text-center">
          <div className="relative inline-block mb-3.5">
            <div
              className="w-[90px] h-[90px] rounded-full flex items-center justify-center text-[28px] font-extrabold text-white mx-auto"
              style={{ background: 'linear-gradient(135deg,#2D4A9C,#C9922A)' }}
            >
              AK
            </div>
            {/* Star badge */}
            <div
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] bg-gold"
              style={{ border: '2px solid #1A2B6B' }}
            >
              ⭐
            </div>
          </div>
          <p className="text-[15px] font-bold text-white mb-0.5">Amara Koné</p>
          <p className="text-[11px] mb-1.5" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Grand Prix TOLA 2024 — Winner
          </p>
          <span className="text-[10px] font-medium text-gold-light">
            🇨🇮 Abidjan, Côte d'Ivoire
          </span>
          <div className="mt-3 flex justify-center">
            <Stars />
          </div>
        </div>

        {/* Right — quote */}
        <div>
          <div
            className="text-[52px] text-gold leading-[0.8] mb-3"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            "
          </div>
          <p
            className="text-[15px] leading-[1.75] italic mb-[18px]"
            style={{ color: 'rgba(255,255,255,0.9)' }}
          >
            Before TOLA, I could barely speak in front of 10 people without shaking. After 6 months
            of training and competing, I stood on an international stage in front of 2,000 people
            and won. TOLA didn't just teach me public speaking — it gave me a voice I didn't know I
            had. This platform is life-changing for African youth.
          </p>
          <span
            className="inline-block text-[10px] font-semibold text-gold-light px-3 py-1 rounded-[20px] mb-3.5"
            style={{
              background: 'rgba(201,146,42,0.15)',
              border: '1px solid rgba(201,146,42,0.3)',
            }}
          >
            Grand Prix TOLA · Leadership Program
          </span>
          <div>
            <Stars />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FILTER BAR
───────────────────────────────────────── */
function FilterBar({ active, onChange }: { active: string; onChange: (f: string) => void }) {
  return (
    <div
      className="flex gap-2 flex-wrap items-center px-8 py-5 bg-tola-gray"
      style={{
        borderTop: '0.5px solid #E8ECF4',
        borderBottom: '0.5px solid #E8ECF4',
      }}
    >
      <span className="text-[11px] font-semibold text-muted mr-1">Filter by:</span>
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`px-3.5 py-1.5 rounded-[20px] text-[11px] font-medium transition-colors border ${
            active === f
              ? 'bg-navy border-navy text-white'
              : 'bg-white border-[#E2E8F0] text-muted hover:border-navy hover:text-navy'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   TESTIMONIAL CARD
───────────────────────────────────────── */
function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div
      className="bg-white rounded-[12px] p-5 flex flex-col gap-3"
      style={{ border: '0.5px solid #E2E8F0' }}
    >
      {/* Top row */}
      <div className="flex justify-between items-start">
        <div
          className="w-[42px] h-[42px] rounded-full flex items-center justify-center text-[14px] font-bold text-white shrink-0"
          style={{ background: t.avatarBg }}
        >
          {t.initials}
        </div>
        <Stars size={12} />
      </div>

      {/* Quote */}
      <div
        className="text-[32px] text-gold leading-[0.7] mb-1"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        "
      </div>
      <p className="text-[12px] text-[#4A5568] leading-[1.7] italic flex-1">{t.text}</p>

      {/* Footer */}
      <div className="pt-3" style={{ borderTop: '0.5px solid #F0F0F0' }}>
        <p className="text-[12px] font-bold text-navy">{t.name}</p>
        <p className="text-[10px] text-muted mb-2">{t.role}</p>
        <div className="flex gap-1.5 flex-wrap">
          {t.tags.map((tag) => (
            <span
              key={tag.label}
              className="text-[9px] font-medium px-2 py-0.5 rounded-[20px]"
              style={
                tag.gold
                  ? { background: 'rgba(201,146,42,0.1)', color: '#8a6010' }
                  : { background: 'rgba(26,43,107,0.07)', color: '#1A2B6B' }
              }
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   VIDEO TESTIMONIALS
───────────────────────────────────────── */
function VideoTestimonials() {
  return (
    <section className="bg-white px-8 py-10">
      <p className="text-[10px] font-semibold text-gold uppercase tracking-[2.5px] mb-1.5">
        Video Stories
      </p>
      <h2 className="text-[22px] font-extrabold text-navy mb-5">Hear It From Them</h2>

      <div className="grid grid-cols-3 gap-4">
        {videos.map((v) => (
          <div
            key={v.name}
            className="rounded-[10px] overflow-hidden"
            style={{ border: '0.5px solid #E2E8F0' }}
          >
            {/* Thumbnail */}
            <div
              className="h-[110px] flex items-center justify-center relative"
              style={{ background: v.bg }}
            >
              <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[14px] hover:bg-white transition-colors">
                ▶
              </button>
            </div>
            {/* Info */}
            <div className="p-3">
              <p className="text-[12px] font-bold text-navy mb-0.5">{v.name}</p>
              <p className="text-[10px] text-muted">{v.role}</p>
              <p className="text-[10px] font-semibold text-gold mt-1">⏱ {v.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CTA
───────────────────────────────────────── */
function CTA() {
  return (
    <section className="bg-navy-dark px-8 py-12 text-center">
      <p className="text-[10px] font-semibold text-gold-light uppercase tracking-[2px] mb-2.5">
        Join the movement
      </p>
      <h2 className="text-[22px] font-extrabold text-white mb-2.5">
        Ready to Write <span className="text-gold-light">Your Story?</span>
      </h2>
      <p
        className="text-[13px] max-w-[380px] mx-auto mb-6"
        style={{ color: 'rgba(255,255,255,0.55)' }}
      >
        Join thousands of young leaders who have already transformed their voice and their future
        with TOLA.
      </p>
      <div className="flex gap-2.5 justify-center">
        <Link
          href="/auth"
          className="px-7 py-3 bg-gold text-white text-[13px] font-bold rounded-[7px] hover:bg-gold-light transition-colors"
        >
          Get Started Today
        </Link>
        <Link
          href="/courses"
          className="px-7 py-3 text-[13px] font-medium rounded-[7px] text-white transition-colors"
          style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.3)' }}
        >
          Explore Programs
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function TestimonialsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <>
      <Hero />
      <FeaturedTestimonial />
      <FilterBar active={activeFilter} onChange={setActiveFilter} />

      {/* Testimonials grid */}
      <section className="bg-tola-gray px-8 py-8">
        <div className="grid grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <TestimonialCard key={t.initials} t={t} />
          ))}
        </div>
      </section>

      <VideoTestimonials />
      <CTA />
    </>
  )
}
