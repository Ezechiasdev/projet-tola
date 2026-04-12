import Link from 'next/link'

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="relative overflow-hidden px-9 pt-16 pb-13 text-center"
      style={{ background: '#0D0D14' }}
    >
      {/* Glows */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px]"
        style={{ background: 'radial-gradient(ellipse, rgba(26,43,107,0.55) 0%, transparent 65%)' }}
      />
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-[280px] h-[280px]"
        style={{ background: 'radial-gradient(circle, rgba(201,146,42,0.1) 0%, transparent 70%)' }}
      />

      <div className="relative z-10">
        {/* Badge */}
        <span
          className="inline-block text-[10px] font-semibold tracking-[2.5px] uppercase px-4 py-1.5 rounded-[20px] mb-5 text-gold-light"
          style={{ border: '1px solid rgba(201,146,42,0.4)' }}
        >
          International Leadership Platform
        </span>

        {/* Title */}
        <h1 className="text-[38px] font-extrabold text-white leading-[1.15] mb-4">
          Empower Your <span className="text-gold-light">Voice,</span>
          <br />
          Lead the <span className="text-gold-light">Future</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-[14px] leading-[1.8] max-w-[520px] mx-auto mb-8"
          style={{ color: 'rgba(255,255,255,0.55)' }}
        >
          Join thousands of young leaders mastering public speaking and leadership skills through
          world-class training and international competitions.
        </p>

        {/* Buttons */}
        <div className="flex gap-3 justify-center mb-10">
          <Link
            href="/courses"
            className="px-8 py-3 bg-gold text-white text-[14px] font-bold rounded-[8px] hover:bg-gold-light transition-colors"
          >
            Explore Programs
          </Link>
          <button
            className="px-7 py-3 text-[14px] font-medium rounded-[8px] transition-colors"
            style={{
              background: 'transparent',
              border: '1.5px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.8)',
            }}
          >
            ▶ Watch Video
          </button>
        </div>

        {/* Image placeholder */}
        <div
          className="flex items-center justify-center h-[180px] max-w-[600px] mx-auto rounded-[12px]"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span className="text-[11px] uppercase tracking-[1.5px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Hero Image / Video
          </span>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   STATS
───────────────────────────────────────── */
function Stats() {
  const items = [
    { num: '50+',    lbl: 'Countries' },
    { num: '10,000+', lbl: 'Students' },
    { num: '500+',   lbl: 'Competitions' },
  ]
  return (
    <div className="bg-gold px-9 py-[22px]">
      <div className="grid grid-cols-3 max-w-[600px] mx-auto text-center">
        {items.map((item, i) => (
          <div
            key={item.lbl}
            className="px-5"
            style={{ borderRight: i < items.length - 1 ? '1px solid rgba(255,255,255,0.25)' : 'none' }}
          >
            <div className="text-[26px] font-extrabold text-white">{item.num}</div>
            <div className="text-[11px] uppercase tracking-[0.5px] mt-1" style={{ color: 'rgba(255,255,255,0.8)' }}>
              {item.lbl}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   MISSION
───────────────────────────────────────── */
function Mission() {
  return (
    <section className="bg-white px-9 py-14 text-center">
      <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">Our Mission</p>
      <h2 className="text-[24px] font-extrabold text-navy leading-[1.3] mb-3.5">
        Building Tomorrow's Leaders
        <br />
        Through the Art of Communication
      </h2>
      <p className="text-[13px] text-muted leading-[1.85] max-w-[540px] mx-auto">
        TOLA provides a transformative platform where young individuals develop confident public
        speaking, critical thinking, and authentic leadership capabilities. Through structured
        training, mentorship, and competitive experiences, we prepare the next generation to
        communicate powerfully and lead with purpose.
      </p>
    </section>
  )
}

/* ─────────────────────────────────────────
   PILLARS
───────────────────────────────────────── */
const pillars = [
  {
    icon: '🎤',
    title: 'Public Speaking',
    desc: 'Master the art of persuasive communication with expert training in speech craft, delivery techniques, and stage presence.',
    accent: '#1A2B6B',
    bg: 'rgba(26,43,107,0.04)',
  },
  {
    icon: '👑',
    title: 'Leadership Training',
    desc: 'Develop essential leadership qualities through mentorship, real-world challenges, and collaborative team experiences.',
    accent: '#C9922A',
    bg: 'rgba(201,146,42,0.05)',
  },
  {
    icon: '🏆',
    title: 'International Competitions',
    desc: 'Compete on global stages, connect with peers worldwide, and showcase your skills in prestigious tournaments.',
    accent: '#0E7A50',
    bg: 'rgba(14,122,80,0.04)',
  },
]

function Pillars() {
  return (
    <section className="bg-white px-9 pb-14">
      <div className="grid grid-cols-3 gap-4">
        {pillars.map((p) => (
          <div
            key={p.title}
            className="rounded-[14px] p-6"
            style={{ background: p.bg, borderTop: `4px solid ${p.accent}` }}
          >
            <div className="text-[28px] mb-3">{p.icon}</div>
            <h3 className="text-[15px] font-extrabold text-navy mb-2">{p.title}</h3>
            <p className="text-[12px] text-muted leading-[1.7] mb-3.5">{p.desc}</p>
            <Link href="#" className="text-[12px] font-semibold text-navy hover:underline">
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FEATURES
───────────────────────────────────────── */
const features = [
  {
    icon: '📚',
    bg: 'rgba(26,43,107,0.08)',
    title: 'World-class LMS Platform',
    desc: 'Access 200+ lessons, quizzes, video content and downloadable resources anytime, anywhere.',
  },
  {
    icon: '🏅',
    bg: 'rgba(201,146,42,0.1)',
    title: 'Recognized Certifications',
    desc: 'Earn internationally recognized certificates that open doors to opportunities worldwide.',
  },
  {
    icon: '🌍',
    bg: 'rgba(14,122,80,0.08)',
    title: 'Global Community',
    desc: 'Join 10,000+ members from 50+ countries in forums, groups and alumni networks.',
  },
  {
    icon: '🧑‍🏫',
    bg: 'rgba(108,59,213,0.08)',
    title: 'Expert Mentorship',
    desc: 'Get personalized coaching from TOLA-certified mentors with proven international track records.',
  },
]

function Features() {
  return (
    <section className="bg-tola-gray px-9 py-14">
      <div className="text-center">
        <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">Why TOLA</p>
        <h2 className="text-[24px] font-extrabold text-navy leading-[1.3]">
          Everything You Need to Become
          <br />
          an Exceptional Speaker
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-7 items-center mt-8">
        {/* Image placeholder */}
        <div
          className="flex items-center justify-center h-[280px] rounded-[14px]"
          style={{ background: '#fff', border: '1px solid #E8ECF4' }}
        >
          <span className="text-[11px] text-muted uppercase tracking-[1px]">
            Platform Preview / Screenshot
          </span>
        </div>

        {/* Feature list */}
        <div className="flex flex-col gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex gap-3.5 items-start">
              <div
                className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-[18px] shrink-0"
                style={{ background: f.bg }}
              >
                {f.icon}
              </div>
              <div>
                <p className="text-[13px] font-bold text-navy mb-1">{f.title}</p>
                <p className="text-[12px] text-muted leading-[1.6]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   COMPETITIONS
───────────────────────────────────────── */
const phases = [
  'National video submission phase',
  'Regional semi-finals (online)',
  'International finals (in-person)',
  'TOLA Awards ceremony',
]

const compStats = [
  { num: '487',   lbl: 'Candidates' },
  { num: '42',    lbl: 'Countries' },
  { num: 'Jun 14', lbl: 'Final date' },
  { num: 'Free',  lbl: 'Entry' },
]

function Competitions() {
  return (
    <section className="px-9 py-14" style={{ background: '#0D0D14' }}>
      <div className="grid gap-7 items-center" style={{ gridTemplateColumns: '1fr 1.2fr' }}>
        {/* Left */}
        <div>
          <p className="text-[10px] font-bold text-gold-light uppercase tracking-[2.5px] mb-2">
            Grand Prix TOLA
          </p>
          <h2 className="text-[22px] font-extrabold text-white leading-[1.3] mb-3">
            Compete on the
            <br />
            World Stage
          </h2>
          <p className="text-[13px] leading-[1.8] mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Our flagship international competition brings together the best young orators from 50+
            countries across 4 electrifying phases.
          </p>

          <div className="flex flex-col gap-2.5 mb-6">
            {phases.map((phase, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div
                  className="w-[26px] h-[26px] rounded-full flex items-center justify-center text-[11px] font-bold text-gold-light shrink-0"
                  style={{
                    background: 'rgba(201,146,42,0.15)',
                    border: '1px solid rgba(201,146,42,0.3)',
                  }}
                >
                  {i + 1}
                </div>
                <span className="text-[12px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  {phase}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/contests"
            className="inline-block px-[26px] py-3 bg-gold text-white text-[13px] font-bold rounded-[8px] hover:bg-gold-light transition-colors"
          >
            Register Now →
          </Link>
        </div>

        {/* Card */}
        <div
          className="rounded-[14px] p-6"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p className="text-[9px] font-semibold text-gold-light uppercase tracking-[2px] mb-2">
            ⭐ Featured — Grand Prix 2025
          </p>
          <h3 className="text-[16px] font-extrabold text-white mb-2">
            Grand Prix TOLA 2025 — World Finals
          </h3>
          <p className="text-[12px] leading-[1.7] mb-4" style={{ color: 'rgba(255,255,255,0.45)' }}>
            The most prestigious oratory competition for youth worldwide. Registration is open —
            don't miss your chance.
          </p>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {compStats.map((s) => (
              <div
                key={s.lbl}
                className="rounded-[8px] p-2.5 text-center"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                <div className="text-[16px] font-extrabold text-gold-light">{s.num}</div>
                <div className="text-[9px] mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/contests"
            className="block w-full py-2.5 bg-gold text-white text-[12px] font-bold rounded-[7px] text-center hover:bg-gold-light transition-colors"
          >
            Register for Grand Prix →
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────── */
const testimonials = [
  {
    text: "TOLA didn't just teach me public speaking — it gave me a voice I didn't know I had. This platform is life-changing for African youth.",
    name: 'Amara Koné',
    role: 'Grand Prix Winner · Abidjan',
    initials: 'AK',
    avatarBg: 'linear-gradient(135deg,#C9922A,#E8A83A)',
  },
  {
    text: 'The leadership modules completely changed how I see myself. I went from follower to team leader in just 3 months of TOLA training.',
    name: 'Marie-Belle Nkosi',
    role: 'Alumni TOLA · Dakar',
    initials: 'MB',
    avatarBg: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)',
  },
  {
    text: 'As a mentor on TOLA, I see students transform every cohort. The platform is thoughtfully built and the community is genuine.',
    name: 'Elias Papadopoulos',
    role: 'Mentor TOLA · Athens',
    initials: 'EP',
    avatarBg: 'linear-gradient(135deg,#C9922A,#101E4A)',
  },
]

function Testimonials() {
  return (
    <section className="bg-white px-9 py-14">
      <div className="text-center">
        <p className="text-[10px] font-bold text-gold uppercase tracking-[2.5px] mb-2">
          They lived TOLA
        </p>
        <h2 className="text-[24px] font-extrabold text-navy leading-[1.3]">
          Voices That Changed Lives
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-7">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-tola-gray rounded-[14px] p-5"
            style={{ border: '1px solid #E8ECF4' }}
          >
            <div className="text-[28px] text-gold leading-[0.8] mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              "
            </div>
            <p className="text-[12px] text-[#4A5568] leading-[1.75] mb-3.5 italic">{t.text}</p>
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                style={{ background: t.avatarBg }}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-[12px] font-bold text-navy">{t.name}</p>
                <p className="text-[10px] text-muted">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PARTNERS
───────────────────────────────────────── */
const partners = ['UNESCO', 'UA Jeunesse', 'OIF', 'Campus France', 'OHADA', 'AFD']

function Partners() {
  return (
    <section
      className="px-9 py-9"
      style={{
        background: '#F4F6FB',
        borderTop: '1px solid #E8ECF4',
        borderBottom: '1px solid #E8ECF4',
      }}
    >
      <p className="text-[11px] font-semibold text-muted text-center uppercase tracking-[1.5px] mb-4">
        They trust TOLA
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
    <section className="bg-navy-dark px-9 py-[60px] text-center">
      <p className="text-[10px] font-semibold text-gold-light uppercase tracking-[2.5px] mb-3">
        Join the movement
      </p>
      <h2 className="text-[26px] font-extrabold text-white mb-3">
        Ready to Begin Your
        <br />
        <span className="text-gold-light">Leadership Journey?</span>
      </h2>
      <p
        className="text-[13px] leading-[1.7] max-w-[420px] mx-auto mb-7"
        style={{ color: 'rgba(255,255,255,0.45)' }}
      >
        Join our global community and unlock your full potential. No credit card required.
      </p>

      <div className="flex gap-3 justify-center">
        <Link
          href="/auth"
          className="px-8 py-3 bg-gold text-white text-[14px] font-bold rounded-[8px] hover:bg-gold-light transition-colors"
        >
          Get Started Today
        </Link>
        <Link
          href="/courses"
          className="px-7 py-3 text-[14px] font-medium rounded-[8px] transition-colors"
          style={{
            background: 'transparent',
            border: '1.5px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          Explore Programs
        </Link>
      </div>

      <p className="text-[11px] mt-3.5" style={{ color: 'rgba(255,255,255,0.25)' }}>
        No credit card required · Free trial available
      </p>
    </section>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Mission />
      <Pillars />
      <Features />
      <Competitions />
      <Testimonials />
      <Partners />
      <CTA />
    </>
  )
}
