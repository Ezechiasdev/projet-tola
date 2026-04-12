import Link from 'next/link'

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="relative overflow-hidden px-9 py-[60px] text-center"
      style={{ background: '#0D0D14' }}
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px]"
        style={{ background: 'radial-gradient(ellipse,rgba(26,43,107,0.55) 0%,transparent 65%)' }}
      />
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-[240px] h-[240px]"
        style={{ background: 'radial-gradient(circle,rgba(201,146,42,0.1) 0%,transparent 70%)' }}
      />
      <div className="relative z-10">
        <span
          className="inline-block text-[10px] font-semibold tracking-[2.5px] uppercase px-4 py-1.5 rounded-[20px] mb-5 text-gold-light"
          style={{ border: '1px solid rgba(201,146,42,0.4)' }}
        >
          Our Story
        </span>
        <h1 className="text-[34px] font-extrabold text-white leading-[1.15] mb-3.5">
          We Believe Every Young
          <br />
          Person Deserves a <span className="text-gold-light">Voice</span>
        </h1>
        <p
          className="text-[13px] leading-[1.8] max-w-[500px] mx-auto"
          style={{ color: 'rgba(255,255,255,0.5)' }}
        >
          TOLA was built on a simple but powerful conviction — that communication is the most
          transformative skill a young person can develop. Since 2017, we've been proving it every
          day.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   STATS STRIP
───────────────────────────────────────── */
function StatsStrip() {
  const items = [
    { num: '2017',    lbl: 'Founded' },
    { num: '10,000+', lbl: 'Alumni trained' },
    { num: '50+',     lbl: 'Countries' },
    { num: '120+',    lbl: 'Partners worldwide' },
  ]
  return (
    <div className="bg-gold px-9 py-[22px]">
      <div className="grid grid-cols-4 text-center">
        {items.map((item, i) => (
          <div
            key={item.lbl}
            className="px-4"
            style={{ borderRight: i < items.length - 1 ? '1px solid rgba(255,255,255,0.25)' : 'none' }}
          >
            <div className="text-[24px] font-extrabold text-white">{item.num}</div>
            <div
              className="text-[10px] uppercase tracking-[0.5px] mt-1"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              {item.lbl}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   STORY
───────────────────────────────────────── */
function Story() {
  return (
    <section className="bg-white px-9 py-14">
      <div className="grid grid-cols-2 gap-10 items-center">
        {/* Image placeholder */}
        <div
          className="flex items-center justify-center h-[280px] rounded-[14px]"
          style={{ background: '#F4F6FB', border: '1px solid #E8ECF4' }}
        >
          <span className="text-[11px] text-muted uppercase tracking-[1px]">
            Founder / Origin Story Image
          </span>
        </div>

        {/* Content */}
        <div>
          <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">
            Our Origin
          </p>
          <h2 className="text-[22px] font-extrabold text-navy leading-[1.3] mb-4">
            Born in West Africa,
            <br />
            Built for the World
          </h2>
          <p className="text-[13px] text-muted leading-[1.85] mb-4">
            TOLA was founded in Cotonou, Bénin, in 2017 by a group of young leaders who noticed a
            critical gap — talented youth across Africa lacked structured access to public speaking
            and leadership training.
          </p>

          <blockquote
            className="rounded-r-[8px] px-[18px] py-3.5 my-[18px]"
            style={{ background: 'rgba(26,43,107,0.04)', borderLeft: '4px solid #C9922A' }}
          >
            <p className="text-[13px] text-navy italic font-medium leading-[1.7]">
              "The most powerful weapon we can give a young person is not a diploma — it's a voice
              they know how to use."
            </p>
            <p className="text-[11px] text-muted mt-1.5">— Founder, TOLA International</p>
          </blockquote>

          <p className="text-[13px] text-muted leading-[1.85]">
            What started as a local oratory club in Cotonou quickly evolved into an international
            academy, attracting young leaders from Dakar to Paris, from Lagos to Montreal. Today,
            TOLA is a globally recognized platform with programs in 50+ countries.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   VALUES
───────────────────────────────────────── */
const values = [
  {
    icon: '🎤',
    name: 'Excellence Oratoire',
    desc: 'We pursue the highest standards in communication training — combining ancient rhetorical principles with modern delivery techniques.',
    featured: true,
  },
  {
    icon: '🌍',
    name: 'Global Impact',
    desc: 'We think globally and act locally. Every young voice we empower creates ripples across communities and borders.',
    featured: false,
  },
  {
    icon: '🤝',
    name: 'Radical Inclusion',
    desc: 'Excellence has no address. We work to ensure every talented young person — regardless of background — can access TOLA.',
    featured: false,
  },
  {
    icon: '🔥',
    name: 'Authentic Leadership',
    desc: 'We develop leaders who lead from within — grounded in values, driven by purpose, not performance.',
    featured: false,
  },
  {
    icon: '📚',
    name: 'Lifelong Learning',
    desc: 'Learning never stops. We build communities of practice where experts become mentors and students become teachers.',
    featured: false,
  },
  {
    icon: '⚡',
    name: 'Bold Innovation',
    desc: 'We challenge the status quo of education — experimenting boldly, failing fast, and always putting learners first.',
    featured: false,
  },
]

function Values() {
  return (
    <section className="px-9 py-14" style={{ background: '#0D0D14' }}>
      <div className="text-center mb-9">
        <p className="text-[10px] font-bold text-gold-light uppercase tracking-[2.5px] mb-2">
          What We Stand For
        </p>
        <h2 className="text-[22px] font-extrabold text-white mb-2">Our Core Values</h2>
        <p
          className="text-[13px] max-w-[440px] mx-auto"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          Every decision we make, every program we build, every competition we organize — guided by
          these principles.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3.5">
        {values.map((v) => (
          <div
            key={v.name}
            className="rounded-[14px] p-6 text-center"
            style={
              v.featured
                ? { background: 'rgba(201,146,42,0.05)', border: '1px solid rgba(201,146,42,0.3)' }
                : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }
            }
          >
            <div className="text-[30px] mb-3">{v.icon}</div>
            <h3 className="text-[14px] font-extrabold text-white mb-2">{v.name}</h3>
            <p className="text-[11px] leading-[1.7]" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {v.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   TIMELINE
───────────────────────────────────────── */
const milestones = [
  {
    year: '2017', short: '17', done: true,
    title: 'Foundation in Cotonou',
    desc: 'TOLA is founded as a local oratory club with 12 founding members and a bold vision for African youth leadership.',
  },
  {
    year: '2019', short: '19', done: true,
    title: 'First Grand Prix TOLA',
    desc: 'Launch of the inaugural Grand Prix — 240 participants from 8 countries. The competition that would define TOLA globally.',
  },
  {
    year: '2021', short: '21', done: true,
    title: 'Digital Platform Launch',
    desc: 'Launch of the TOLA LMS platform — enabling online training and reaching youth across 30+ countries for the first time.',
  },
  {
    year: '2023', short: '23', done: true,
    title: 'UNESCO Partnership',
    desc: 'TOLA partners with UNESCO to expand its reach in fragile states and underserved communities across sub-Saharan Africa.',
  },
  {
    year: '2025', short: '25', done: false,
    title: '10,000 Alumni Milestone',
    desc: 'TOLA crosses 10,000 trained alumni across 50+ countries — and sets its sights on 100,000 by 2030.',
  },
]

function Timeline() {
  return (
    <section className="bg-white px-9 py-14">
      <div className="text-center">
        <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">
          Our Journey
        </p>
        <h2 className="text-[22px] font-extrabold text-navy leading-[1.3]">
          From Local Club to Global Academy
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-10 mt-8">
        {/* List */}
        <div className="flex flex-col">
          {milestones.map((m, i) => (
            <div
              key={m.year}
              className="flex gap-4"
              style={{ paddingBottom: i < milestones.length - 1 ? '24px' : '0' }}
            >
              <div className="flex flex-col items-center">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shrink-0 z-10"
                  style={{ background: m.done ? '#C9922A' : '#1A2B6B' }}
                >
                  {m.short}
                </div>
                {i < milestones.length - 1 && (
                  <div className="w-0.5 flex-1 bg-[#E8ECF4] mt-1" />
                )}
              </div>
              <div>
                <p className="text-[11px] font-extrabold text-gold mb-1">{m.year}</p>
                <p className="text-[13px] font-bold text-navy mb-1.5">{m.title}</p>
                <p className="text-[11px] text-muted leading-[1.6]">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Image placeholder */}
        <div
          className="flex items-center justify-center rounded-[14px] min-h-[320px]"
          style={{ background: '#F4F6FB', border: '1px solid #E8ECF4' }}
        >
          <span className="text-[11px] text-muted uppercase tracking-[1px]">
            Timeline Visual / Map
          </span>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   MISSION / VISION / AMBITION
───────────────────────────────────────── */
const mvvCards = [
  {
    icon: '🎯',
    label: 'Mission',
    title: 'Empower Every Young Voice',
    desc: 'To provide every young person on earth with world-class access to oratory training, leadership development and transformative competitive experiences.',
  },
  {
    icon: '🔭',
    label: 'Vision',
    title: 'A Generation of Confident Leaders',
    desc: 'We envision a world where every young person — regardless of their origin — can stand up, speak up, and lead with clarity, courage and compassion.',
  },
  {
    icon: '🚀',
    label: 'Ambition 2030',
    title: '100,000 Leaders Trained',
    desc: "By 2030, TOLA aims to have trained 100,000 young leaders across 80+ countries — becoming the world's leading youth oratory and leadership platform.",
  },
]

function MVV() {
  return (
    <section className="bg-tola-gray px-9 py-14">
      <div className="text-center">
        <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">
          Our Foundation
        </p>
        <h2 className="text-[22px] font-extrabold text-navy leading-[1.3]">
          Mission, Vision &amp; Ambition
        </h2>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-8">
        {mvvCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-[14px] p-6"
            style={{ border: '1px solid #E8ECF4' }}
          >
            <div className="text-[28px] mb-3">{card.icon}</div>
            <p className="text-[10px] font-bold text-gold uppercase tracking-[2px] mb-1.5">
              {card.label}
            </p>
            <h3 className="text-[15px] font-extrabold text-navy mb-2.5">{card.title}</h3>
            <p className="text-[12px] text-muted leading-[1.7]">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   TEAM
───────────────────────────────────────── */
const team = [
  {
    initials: 'FA',
    name: 'Founder & CEO',
    role: 'Visionary Leader',
    country: '🇧🇯 Cotonou, Bénin',
    avatarBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)',
    socials: ['li', 'tw'],
  },
  {
    initials: 'DA',
    name: 'Academic Director',
    role: 'Curriculum & Programs',
    country: "🇨🇮 Abidjan, Côte d'Ivoire",
    avatarBg: 'linear-gradient(135deg,#C9922A,#101E4A)',
    socials: ['li', 'tw'],
  },
  {
    initials: 'RP',
    name: 'Partnerships Director',
    role: 'Institutional Relations',
    country: '🇫🇷 Paris, France',
    avatarBg: 'linear-gradient(135deg,#0E7A50,#1A2B6B)',
    socials: ['li', 'tw'],
  },
  {
    initials: 'TK',
    name: 'Tech Lead',
    role: 'Platform & Innovation',
    country: '🇳🇬 Lagos, Nigeria',
    avatarBg: 'linear-gradient(135deg,#2D4A9C,#C9922A)',
    socials: ['li', 'gh'],
  },
]

function Team() {
  return (
    <section className="bg-white px-9 py-14">
      <div className="text-center">
        <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">
          Our People
        </p>
        <h2 className="text-[22px] font-extrabold text-navy leading-[1.3]">
          The Team Behind TOLA
        </h2>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-8">
        {team.map((member) => (
          <div
            key={member.initials}
            className="bg-tola-gray rounded-[14px] p-5 text-center"
            style={{ border: '1px solid #E8ECF4' }}
          >
            <div
              className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-[20px] font-extrabold text-white"
              style={{ background: member.avatarBg }}
            >
              {member.initials}
            </div>
            <p className="text-[13px] font-bold text-navy mb-0.5">{member.name}</p>
            <p className="text-[10px] font-semibold text-gold uppercase tracking-[0.5px] mb-1.5">
              {member.role}
            </p>
            <p className="text-[11px] text-muted">{member.country}</p>
            <div className="flex gap-1.5 justify-center mt-2.5">
              {member.socials.map((s) => (
                <Link
                  key={s}
                  href="#"
                  className="w-6 h-6 rounded-[5px] flex items-center justify-center text-[9px] font-bold text-navy hover:bg-navy/10 transition-colors"
                  style={{ background: 'rgba(26,43,107,0.07)' }}
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   IMPACT
───────────────────────────────────────── */
const impactStats = [
  { num: '10,432', lbl: 'Alumni trained' },
  { num: '50+',    lbl: 'Countries' },
  { num: '4,720',  lbl: 'Certificates issued' },
  { num: '98%',    lbl: 'Satisfaction rate' },
]

const impactCards = [
  {
    icon: '🎤',
    title: 'Oratory Excellence',
    desc: '500+ international competitions organized, producing a generation of world-class young communicators.',
  },
  {
    icon: '🌍',
    title: 'Global Reach',
    desc: 'Present on 5 continents with active programs in French, English and Portuguese-speaking countries.',
  },
  {
    icon: '🤝',
    title: 'Institutional Trust',
    desc: 'Recognized by UNESCO, the African Union and 120+ institutional partners as a leading youth leadership platform.',
  },
]

function Impact() {
  return (
    <section className="bg-navy px-9 py-14">
      <div className="grid grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-[10px] font-bold text-gold-light uppercase tracking-[2.5px] mb-2">
            Our Impact
          </p>
          <h2 className="text-[22px] font-extrabold text-white leading-[1.3] mb-3">
            Numbers That Tell
            <br />
            a Human Story
          </h2>
          <p
            className="text-[13px] leading-[1.8] mb-5"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            Behind every statistic is a young person who found their voice, a community that gained
            a leader, a future that got a little brighter.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {impactStats.map((s) => (
              <div
                key={s.lbl}
                className="rounded-[10px] p-3.5"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="text-[20px] font-extrabold text-gold-light">{s.num}</div>
                <div className="text-[10px] mt-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {impactCards.map((card) => (
            <div
              key={card.title}
              className="rounded-[12px] p-[18px] flex gap-3.5 items-start"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                className="w-[38px] h-[38px] rounded-[9px] flex items-center justify-center text-[18px] shrink-0"
                style={{ background: 'rgba(201,146,42,0.12)' }}
              >
                {card.icon}
              </div>
              <div>
                <p className="text-[13px] font-bold text-white mb-1">{card.title}</p>
                <p className="text-[11px] leading-[1.6]" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PARTNERS
───────────────────────────────────────── */
const partners = [
  'UNESCO', 'UA Jeunesse', 'OIF', 'Campus France',
  'OHADA', 'AFD', 'Orange Foundation', 'UNDP',
]

function Partners() {
  return (
    <section
      className="px-9 py-10"
      style={{ background: '#F4F6FB', borderTop: '1px solid #E8ECF4' }}
    >
      <p className="text-[11px] font-semibold text-muted text-center uppercase tracking-[1.5px] mb-4">
        Our trusted partners
      </p>
      <div className="flex gap-2.5 justify-center flex-wrap">
        {partners.map((p) => (
          <div
            key={p}
            className="bg-white rounded-[8px] px-5 py-2.5 text-[11px] font-bold text-muted tracking-[1px]"
            style={{ border: '1px solid #E8ECF4' }}
          >
            {p}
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
    <section className="px-9 py-14 text-center" style={{ background: '#0D0D14' }}>
      <p className="text-[10px] font-semibold text-gold-light uppercase tracking-[2.5px] mb-3">
        Join the movement
      </p>
      <h2 className="text-[24px] font-extrabold text-white mb-3">
        Be Part of <span className="text-gold-light">Our Story</span>
      </h2>
      <p
        className="text-[13px] leading-[1.7] max-w-[400px] mx-auto mb-7"
        style={{ color: 'rgba(255,255,255,0.4)' }}
      >
        Whether you're a student, a trainer, an institution or a partner — there's a place for you
        at TOLA.
      </p>
      <div className="flex gap-3 justify-center">
        <Link
          href="/auth"
          className="px-8 py-3 bg-gold text-white text-[13px] font-bold rounded-[8px] hover:bg-gold-light transition-colors"
        >
          Join TOLA Today
        </Link>
        <Link
          href="/partners/become"
          className="px-7 py-3 text-[13px] font-medium rounded-[8px] transition-colors"
          style={{
            background: 'transparent',
            border: '1.5px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          Become a Partner
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function AboutPage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <Story />
      <Values />
      <Timeline />
      <MVV />
      <Team />
      <Impact />
      <Partners />
      <CTA />
    </>
  )
}
