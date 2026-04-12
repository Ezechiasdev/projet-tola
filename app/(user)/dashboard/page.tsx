import Link from 'next/link'

/* ─────────────────────────────────────────
   WELCOME BANNER
───────────────────────────────────────── */
function WelcomeBanner() {
  return (
    <div
      className="bg-navy rounded-[14px] px-7 py-6 grid gap-5 items-center mb-5 relative overflow-hidden"
      style={{ gridTemplateColumns: '1fr auto' }}
    >
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-[200px] h-[200px]"
        style={{ background: 'radial-gradient(circle,rgba(201,146,42,0.15) 0%,transparent 70%)' }}
      />
      <div className="relative z-10">
        <p className="text-[10px] font-semibold text-gold-light uppercase tracking-[2px] mb-2">
          Bon retour 👋
        </p>
        <h1 className="text-[20px] font-extrabold text-white mb-1.5">
          Bonjour, <span className="text-gold-light">Jean !</span>
        </h1>
        <p className="text-[12px] leading-[1.6] mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Tu es à 60% de compléter ta phase 2. Continue sur ta lancée — ton certificat TOLA t'attend.
        </p>
        <Link
          href="/my-courses"
          className="inline-block px-5 py-2 bg-gold text-white text-[12px] font-bold rounded-[7px] hover:bg-gold-light transition-colors"
        >
          ▶ Reprendre le cours
        </Link>
      </div>

      <div className="relative z-10 flex flex-col gap-2 shrink-0">
        {[
          { num: '35%',  lbl: 'Parcours complété',  color: 'text-gold-light' },
          { num: '#3',   lbl: 'Classement cohorte', color: 'text-gold-light' },
          { num: '92%',  lbl: 'Quiz moyen',         color: 'text-[#3DD68C]' },
        ].map((s) => (
          <div
            key={s.lbl}
            className="rounded-[9px] px-4 py-2.5 text-center"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className={`text-[16px] font-extrabold ${s.color}`}>{s.num}</div>
            <div className="text-[9px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{s.lbl}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   KPI ROW
───────────────────────────────────────── */
const kpis = [
  { icon: '📚', bg: 'rgba(26,43,107,0.08)',   num: '8',   lbl: 'Modules complétés',  badge: '+2 ce mois',  badgeStyle: { background: 'rgba(201,146,42,0.1)', color: '#C9922A' } },
  { icon: '⏱',  bg: 'rgba(14,122,80,0.08)',   num: '24h', lbl: 'Temps de formation', badge: '↑ actif',     badgeStyle: { background: '#DCF5E9', color: '#0E7A50' } },
  { icon: '🏆', bg: 'rgba(201,146,42,0.1)',   num: '3',   lbl: 'Quiz réussis',       badge: 'Phase 2',     badgeStyle: { background: 'rgba(201,146,42,0.1)', color: '#C9922A' } },
  { icon: '🌍', bg: 'rgba(26,43,107,0.08)',   num: '24',  lbl: 'Connexions réseau',  badge: '24 connexions', badgeStyle: { background: 'rgba(201,146,42,0.1)', color: '#C9922A' } },
]

function KpiRow() {
  return (
    <div className="grid grid-cols-4 gap-3 mb-5">
      {kpis.map((k) => (
        <div
          key={k.lbl}
          className="bg-white rounded-[11px] p-4"
          style={{ border: '1px solid #E8ECF4' }}
        >
          <div className="flex justify-between items-start mb-2.5">
            <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-[16px]" style={{ background: k.bg }}>
              {k.icon}
            </div>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[20px]" style={k.badgeStyle}>
              {k.badge}
            </span>
          </div>
          <div className="text-[20px] font-extrabold text-navy mb-0.5">{k.num}</div>
          <div className="text-[11px] text-muted">{k.lbl}</div>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   COURSES IN PROGRESS
───────────────────────────────────────── */
const courses = [
  {
    icon: '🧠', bg: 'rgba(26,43,107,0.08)',
    title: 'Rhétorique & Argumentation', meta: 'Phase 2 · Leçon 5/7',
    pct: 60, fillColor: '#C9922A',
    pctLabel: '60% complété', pctColor: 'text-muted',
    btnLabel: '▶ Reprendre', btnStyle: { background: '#1A2B6B' },
  },
  {
    icon: '🎤', bg: 'rgba(201,146,42,0.1)',
    title: "Art oratoire — Fondations", meta: 'Phase 1 · Terminé',
    pct: 100, fillColor: '#0E7A50',
    pctLabel: '✓ Complété · Score : 92%', pctColor: 'text-[#0E7A50]',
    btnLabel: 'Revoir', btnStyle: { background: '#0E7A50' },
  },
  {
    icon: '📖', bg: 'rgba(14,122,80,0.08)',
    title: 'Storytelling & Émotion', meta: 'Phase 2 · Pas encore démarré',
    pct: 0, fillColor: '#C9922A',
    pctLabel: 'À débloquer', pctColor: 'text-muted',
    btnLabel: '🔒', btnStyle: { background: '#E8ECF4', color: '#6B7A99', cursor: 'not-allowed' },
  },
]

function CoursesCard() {
  return (
    <div className="bg-white rounded-[12px] p-[18px]" style={{ border: '1px solid #E8ECF4' }}>
      <div className="flex justify-between items-center mb-3.5">
        <h2 className="text-[13px] font-bold text-navy">Mes cours en cours</h2>
        <Link href="/my-courses" className="text-[11px] font-semibold text-gold hover:underline">
          Voir tous →
        </Link>
      </div>
      {courses.map((c) => (
        <div
          key={c.title}
          className="flex gap-3 items-center py-2.5"
          style={{ borderBottom: '1px solid #F0F4F8' }}
        >
          <div
            className="w-11 h-11 rounded-[8px] flex items-center justify-center text-[18px] shrink-0"
            style={{ background: c.bg }}
          >
            {c.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-navy mb-0.5">{c.title}</p>
            <p className="text-[10px] text-muted mb-1.5">{c.meta}</p>
            <div className="h-[3px] bg-[#E8ECF4] rounded-full">
              <div className="h-full rounded-full transition-all" style={{ width: `${c.pct}%`, background: c.fillColor }} />
            </div>
            <p className={`text-[10px] mt-1 ${c.pctColor}`}>{c.pctLabel}</p>
          </div>
          <button
            className="px-3 py-1.5 text-white text-[10px] font-semibold rounded-[5px] shrink-0"
            style={c.btnStyle}
          >
            {c.btnLabel}
          </button>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   RECENT ACTIVITY
───────────────────────────────────────── */
const activities = [
  { dot: '✓', dotBg: '#DCF5E9',                    text: <>Quiz <strong>Rhétorique</strong> complété — Score 78%</>,      time: 'Il y a 2h' },
  { dot: '💬', dotBg: 'rgba(26,43,107,0.08)',       text: <>Nouveau message de <strong>Fatou Diallo</strong></>,          time: 'Il y a 5h' },
  { dot: '🏆', dotBg: 'rgba(201,146,42,0.1)',       text: <>Candidature <strong>Grand Prix 2025</strong> soumise</>,      time: 'Hier' },
  { dot: '👥', dotBg: 'rgba(26,43,107,0.08)',       text: <>Rejoint le groupe <strong>Orateurs Afrique</strong></>,      time: 'Il y a 2j' },
  { dot: '📜', dotBg: 'rgba(14,122,80,0.08)',       text: <>Certificat <strong>Phase 1</strong> délivré</>,              time: 'Il y a 3j' },
]

function ActivityCard() {
  return (
    <div className="bg-white rounded-[12px] p-[18px]" style={{ border: '1px solid #E8ECF4' }}>
      <div className="flex justify-between items-center mb-3.5">
        <h2 className="text-[13px] font-bold text-navy">Activité récente</h2>
        <Link href="/notifications" className="text-[11px] font-semibold text-gold hover:underline">
          Tout voir →
        </Link>
      </div>
      {activities.map((a, i) => (
        <div
          key={i}
          className="flex gap-2.5 items-start py-2.5"
          style={{ borderBottom: i < activities.length - 1 ? '1px solid #F0F4F8' : 'none' }}
        >
          <div
            className="w-7 h-7 rounded-[8px] flex items-center justify-center text-[13px] shrink-0"
            style={{ background: a.dotBg }}
          >
            {a.dot}
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-navy leading-[1.5]">{a.text}</p>
            <p className="text-[10px] text-muted mt-0.5">{a.time}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   UPCOMING EVENTS
───────────────────────────────────────── */
const upcomingEvents = [
  { day: '15', mon: 'Mai', title: 'Bootcamp Prise de parole', meta: 'En ligne · 10h–13h', badge: 'Online', badgeStyle: { background: 'rgba(26,43,107,0.08)', color: '#1A2B6B' } },
  { day: '22', mon: 'Mai', title: 'Demi-finale Grand Prix',   meta: 'Zoom · 14h–17h',     badge: 'Live',   badgeStyle: { background: 'rgba(192,57,43,0.1)',  color: '#C0392B' } },
  { day: '06', mon: 'Jun', title: 'Coaching avec Prof. Koffi', meta: '1h · Session mensuelle', badge: 'Coaching', badgeStyle: { background: 'rgba(26,43,107,0.08)', color: '#1A2B6B' } },
]

function UpcomingCard() {
  return (
    <div className="bg-white rounded-[12px] p-[18px]" style={{ border: '1px solid #E8ECF4' }}>
      <div className="flex justify-between items-center mb-3.5">
        <h2 className="text-[13px] font-bold text-navy">Événements à venir</h2>
        <Link href="/events" className="text-[11px] font-semibold text-gold hover:underline">
          Voir →
        </Link>
      </div>
      {upcomingEvents.map((e, i) => (
        <div
          key={i}
          className="flex gap-3 items-center py-2.5"
          style={{ borderBottom: i < upcomingEvents.length - 1 ? '1px solid #F0F4F8' : 'none' }}
        >
          <div className="text-center min-w-[36px]">
            <div className="text-[16px] font-extrabold text-navy leading-none">{e.day}</div>
            <div className="text-[9px] text-muted uppercase">{e.mon}</div>
          </div>
          <div className="flex-1">
            <p className="text-[12px] font-semibold text-navy mb-0.5">{e.title}</p>
            <p className="text-[10px] text-muted">{e.meta}</p>
          </div>
          <span className="text-[9px] font-semibold px-2.5 py-1 rounded-[20px] shrink-0" style={e.badgeStyle}>
            {e.badge}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   CERTIFICATE WIDGET
───────────────────────────────────────── */
function CertWidget() {
  return (
    <div
      className="rounded-[12px] p-[18px] text-center"
      style={{ background: 'linear-gradient(135deg,#101E4A,#1A2B6B)' }}
    >
      <div className="text-[32px] mb-2">🏅</div>
      <h3 className="text-[13px] font-bold text-white mb-1">Certificat TOLA</h3>
      <p className="text-[11px] leading-[1.6] mb-3" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Complete ton parcours pour obtenir ton certificat international reconnu.
      </p>
      <div className="flex justify-between text-[10px] mb-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
        <span>Progression</span><span>35%</span>
      </div>
      <div className="h-[5px] rounded-full mb-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div className="h-full rounded-full bg-gold" style={{ width: '35%' }} />
      </div>
      <Link
        href="/my-courses"
        className="block w-full py-2.5 bg-gold text-white text-[11px] font-bold rounded-[7px] hover:bg-gold-light transition-colors"
      >
        Voir mon parcours
      </Link>
    </div>
  )
}

/* ─────────────────────────────────────────
   LEADERBOARD
───────────────────────────────────────── */
const leaders = [
  { rank: '1', rankColor: '#C9922A',  initials: 'AK', avatarBg: 'linear-gradient(135deg,#C9922A,#E8A83A)', name: 'Amara Koné',    score: '96%', isMe: false },
  { rank: '2', rankColor: '#7B9EFF',  initials: 'MB', avatarBg: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)', name: 'Marie-Belle N.', score: '88%', isMe: false },
  { rank: '3', rankColor: '#1A2B6B',  initials: 'JD', avatarBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)', name: 'Toi — Jean D.',  score: '78%', isMe: true  },
  { rank: '4', rankColor: '#6B7A99',  initials: 'FD', avatarBg: 'linear-gradient(135deg,#C9922A,#101E4A)', name: 'Fatou D.',       score: '72%', isMe: false },
  { rank: '5', rankColor: '#6B7A99',  initials: 'KM', avatarBg: 'linear-gradient(135deg,#0E7A50,#1A2B6B)', name: 'Kwame M.',       score: '68%', isMe: false },
]

function Leaderboard() {
  return (
    <div className="bg-white rounded-[12px] p-[18px]" style={{ border: '1px solid #E8ECF4' }}>
      <div className="flex justify-between items-center mb-3.5">
        <h2 className="text-[13px] font-bold text-navy">Classement cohorte</h2>
        <Link href="/results" className="text-[11px] font-semibold text-gold hover:underline">
          Complet →
        </Link>
      </div>
      {leaders.map((l, i) => (
        <div
          key={l.initials}
          className={`flex items-center gap-2.5 py-2 ${i < leaders.length - 1 ? 'border-b border-[#F0F4F8]' : ''} ${l.isMe ? 'rounded-[7px] px-1.5' : ''}`}
          style={l.isMe ? { background: 'rgba(26,43,107,0.05)' } : {}}
        >
          <span className="text-[13px] font-extrabold min-w-[20px]" style={{ color: l.rankColor }}>
            {l.rank}
          </span>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
            style={{ background: l.avatarBg }}
          >
            {l.initials}
          </div>
          <span className={`text-[12px] flex-1 text-navy ${l.isMe ? 'font-bold' : 'font-medium'}`}>
            {l.name}
          </span>
          <span className="text-[12px] font-bold text-gold">{l.score}</span>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   QUICK ACTIONS
───────────────────────────────────────── */
const quickActions = [
  { icon: '▶', label: 'Reprendre le cours', href: '/my-courses' },
  { icon: '🏆', label: 'Voir mes concours',  href: '/contests' },
  { icon: '💬', label: 'Accéder au forum',   href: '/forum' },
  { icon: '📜', label: 'Mes certificats',    href: '/certificate' },
]

function QuickActions() {
  return (
    <div className="bg-white rounded-[12px] p-[18px]" style={{ border: '1px solid #E8ECF4' }}>
      <h2 className="text-[13px] font-bold text-navy mb-3.5">Actions rapides</h2>
      <div className="grid grid-cols-4 gap-2.5">
        {quickActions.map((qa) => (
          <Link
            key={qa.label}
            href={qa.href}
            className="bg-white rounded-[10px] p-3.5 text-center hover:bg-tola-gray hover:border-[#C8D0E0] transition-colors"
            style={{ border: '1px solid #E8ECF4' }}
          >
            <div className="text-[22px] mb-1.5">{qa.icon}</div>
            <div className="text-[11px] font-semibold text-navy">{qa.label}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function DashboardPage() {
  return (
    <div className="p-6">
      <WelcomeBanner />
      <KpiRow />

      {/* Row 1 — Courses + Activity */}
      <div className="grid gap-3.5 mb-3.5" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <CoursesCard />
        <ActivityCard />
      </div>

      {/* Row 2 — Upcoming + Cert + Leaderboard */}
      <div className="grid grid-cols-3 gap-3.5 mb-3.5">
        <UpcomingCard />
        <CertWidget />
        <Leaderboard />
      </div>

      <QuickActions />
    </div>
  )
}
