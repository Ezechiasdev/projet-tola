'use client'

import { useState } from 'react'

const FILTER_TABS = [
  { id: 'all',      label: 'Toutes',   count: 8 },
  { id: 'cours',    label: 'Cours',    count: 3 },
  { id: 'concours', label: 'Concours', count: 2 },
  { id: 'messages', label: 'Messages', count: 2 },
  { id: 'system',   label: 'Système',  count: 1 },
]

const categories = [
  { color: '#C9922A', label: 'Concours',            count: 2, gold: true,  red: false },
  { color: '#1A2B6B', label: 'Cours & Formation',   count: 3, gold: false, red: false },
  { color: '#6C3BD5', label: 'Messages',             count: 2, gold: false, red: false },
  { color: '#C0392B', label: 'Alertes système',      count: 1, gold: false, red: true  },
  { color: '#0E7A50', label: 'Certificats & Badges', count: 2, gold: false, red: false },
]

const prefs = [
  { icon: '📧', label: 'Notifications email', variant: 'navy', on: true  },
  { icon: '📱', label: 'Notifications push',  variant: 'navy', on: true  },
  { icon: '🏆', label: 'Alertes concours',    variant: 'gold', on: true  },
  { icon: '💬', label: 'Messages directs',    variant: 'navy', on: true  },
  { icon: '📰', label: 'Newsletter TOLA',     variant: 'navy', on: false },
]

const typeStyle: Record<string, { border: string; bg: string; dot: string }> = {
  gold:  { border: '#C9922A', bg: 'rgba(201,146,42,0.02)',  dot: '#C9922A' },
  green: { border: '#0E7A50', bg: 'rgba(14,122,80,0.02)',   dot: '#0E7A50' },
  red:   { border: '#C0392B', bg: 'rgba(192,57,43,0.02)',   dot: '#C0392B' },
  navy:  { border: '#1A2B6B', bg: 'rgba(26,43,107,0.02)',   dot: '#1A2B6B' },
  read:  { border: 'transparent', bg: 'transparent',        dot: ''        },
}

export default function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [toggles, setToggles] = useState(prefs.map((p) => p.on))

  const toggle = (i: number) =>
    setToggles((prev) => prev.map((v, idx) => (idx === i ? !v : v)))

  return (
    <div className="p-5" style={{ background: '#F4F6FB', minHeight: '100%' }}>
      <div className="grid gap-3.5" style={{ gridTemplateColumns: '1fr 300px' }}>

        {/* ── Notifications panel ── */}
        <div className="bg-white rounded-[12px] border border-[#E8ECF4] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8ECF4]">
            <div className="flex items-center gap-2.5">
              <span className="text-[15px] font-extrabold text-navy">Notifications</span>
              <span className="text-[10px] font-extrabold text-white px-2 py-0.5 rounded-[20px]" style={{ background: '#C0392B' }}>
                8 non lues
              </span>
            </div>
            <div className="flex gap-2">
              <button className="text-[11px] font-semibold text-navy px-3.5 py-1.5 rounded-[6px] border border-[#E8ECF4]" style={{ background: '#F4F6FB' }}>
                ✓ Tout marquer comme lu
              </button>
              <button className="text-[12px] text-muted px-3 py-1.5 rounded-[6px] border border-[#E8ECF4]" style={{ background: '#F4F6FB' }}>
                ⚙️
              </button>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex px-5 border-b border-[#E8ECF4]">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 text-[11px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'text-navy border-gold font-bold'
                    : 'text-muted border-transparent'
                }`}
              >
                {tab.label}
                <span
                  className="text-[9px] font-bold px-1.5 py-0.5 rounded-[10px]"
                  style={
                    activeFilter === tab.id
                      ? { background: '#1A2B6B', color: '#fff' }
                      : { background: '#E8ECF4', color: '#6B7A99' }
                  }
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* TODAY */}
          <DateGroup label="Aujourd'hui" />

          <NotifItem
            type="gold"
            avatarBg="#C9922A" avatarContent="🏆"
            badgeBg="#C9922A"  badgeContent="🏅"
            time="Il y a 15 min" tag="Concours"
            tagClass="rgba(201,146,42,0.1)" tagColor="#8a6010"
            primaryBtn="Voir →"
          >
            <strong>Candidature approuvée !</strong> Votre dossier pour le <strong>Grand Prix TOLA 2025</strong> a été accepté. Vous êtes qualifié pour la Phase 1.
            <PreviewCard
              thumbBg="rgba(201,146,42,0.1)" thumbIcon="🏆"
              title="Grand Prix TOLA 2025"
              meta="Phase 1 — Dépôt vidéo · Délai : 20 mai 2025"
              bg="rgba(26,43,107,0.03)" border="rgba(26,43,107,0.08)"
            />
          </NotifItem>

          <NotifItem
            type="navy"
            avatarBg="linear-gradient(135deg,#C9922A,#101E4A)" avatarContent="FD"
            badgeBg="#6C3BD5" badgeContent="💬"
            time="Il y a 42 min" tag="Message"
            tagClass="rgba(108,59,213,0.08)" tagColor="#6C3BD5"
            primaryBtn="Répondre"
          >
            <strong>Fatou Diallo</strong> vous a envoyé un message : <em>&ldquo;Félicitations pour ta candidature ! Tu es prêt pour...&rdquo;</em>
          </NotifItem>

          <NotifItem
            type="green"
            avatarBg="#0E7A50" avatarContent="📜"
            badgeBg="#0E7A50" badgeContent="✓"
            time="Il y a 2h" tag="Cours"
            tagClass="rgba(26,43,107,0.08)" tagColor="#1A2B6B"
            primaryBtn="Voir →"
          >
            <strong>Quiz complété avec succès !</strong> Vous avez obtenu <strong>78%</strong> au quiz <strong>Rhétorique & Argumentation</strong>. Badge &ldquo;Orateur confirmé&rdquo; débloqué.
            <PreviewCard
              thumbBg="rgba(14,122,80,0.1)" thumbIcon="🧠"
              title="Rhétorique & Argumentation"
              meta="Score : 78% · Badge débloqué 🎖"
              bg="rgba(14,122,80,0.04)" border="rgba(14,122,80,0.1)"
              progress={60} progressColor="#0E7A50"
            />
          </NotifItem>

          <NotifItem
            type="navy"
            avatarBg="linear-gradient(135deg,#1A2B6B,#2D4A9C)" avatarContent="MB"
            badgeBg="#6C3BD5" badgeContent="💬"
            time="Il y a 3h" tag="Communauté"
            tagClass="rgba(108,59,213,0.08)" tagColor="#6C3BD5"
            primaryBtn="Voir →"
          >
            <strong>Marie-Belle Nkosi</strong> a commenté votre post dans le groupe <strong>Orateurs d&apos;Afrique</strong> : <em>&ldquo;Super analyse de ce discours !&rdquo;</em>
          </NotifItem>

          {/* YESTERDAY */}
          <DateGroup label="Hier" />

          <NotifItem
            type="navy"
            avatarBg="linear-gradient(135deg,#1A2B6B,#C9922A)" avatarContent="🎓"
            badgeBg="#1A2B6B" badgeContent="📚"
            time="Hier · 14h22" tag="Cours"
            tagClass="rgba(26,43,107,0.08)" tagColor="#1A2B6B"
            primaryBtn="Commencer"
          >
            Nouvelle leçon disponible dans <strong>Rhétorique & Argumentation</strong> : <strong>&ldquo;Les sophismes et comment les contrer&rdquo;</strong> — 18 min.
            <PreviewCard
              thumbBg="rgba(26,43,107,0.08)" thumbIcon="🧠"
              title="Leçon 6/7 — Les sophismes"
              meta="Vidéo · 18 min · Quiz inclus"
              bg="rgba(26,43,107,0.03)" border="rgba(26,43,107,0.08)"
              progress={60} progressColor="#C9922A"
            />
          </NotifItem>

          <NotifItem
            type="red"
            avatarBg="#C0392B" avatarContent="⚠️"
            badgeBg="#C0392B" badgeContent="!"
            time="Hier · 09h00" tag="Alerte"
            tagClass="rgba(192,57,43,0.08)" tagColor="#C0392B"
            primaryBtn="Agir →" primaryBtnBg="#C0392B"
          >
            <strong>Rappel important :</strong> La date limite de dépôt vidéo pour le <strong>Grand Prix TOLA 2025</strong> est dans <strong>5 jours</strong> (20 mai 2025). Ne manquez pas cette échéance !
          </NotifItem>

          {/* THIS WEEK */}
          <DateGroup label="Cette semaine" />

          <NotifItem
            type="read" isRead
            avatarBg="linear-gradient(135deg,#0E7A50,#1A2B6B)" avatarContent="AK"
            badgeBg="#C9922A" badgeContent="👥"
            time="Il y a 3j" tag="Réseau"
            tagClass="#E8ECF4" tagColor="#6B7A99"
            primaryBtn="Voir profil" secondaryBtn="🗑"
          >
            <strong>Amara Koné</strong> a accepté votre demande de connexion. Vous êtes maintenant connectés dans le réseau TOLA.
          </NotifItem>

          <NotifItem
            type="read" isRead
            avatarBg="#1A2B6B" avatarContent="📜"
            badgeBg="#0E7A50" badgeContent="✓"
            time="Il y a 4j" tag="Certificat"
            tagClass="rgba(14,122,80,0.1)" tagColor="#0E7A50"
            primaryBtn="Télécharger" secondaryBtn="🗑"
          >
            Votre <strong>certificat Phase 1 — Art oratoire</strong> a été généré et est maintenant disponible dans votre espace personnel.
          </NotifItem>

          {/* Load more */}
          <div className="px-5 py-3.5 text-center border-t border-[#E8ECF4]">
            <button className="text-[12px] font-semibold text-navy px-6 py-2 rounded-[7px] border border-[#E8ECF4] bg-white hover:bg-tola-gray transition-colors">
              Charger plus de notifications
            </button>
          </div>
        </div>

        {/* ── Sidebar ── */}
        <div className="flex flex-col gap-3.5">

          {/* Summary */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-[18px]">
            <div className="flex items-center gap-1.5 mb-3.5">
              <div className="w-[5px] h-[5px] rounded-full bg-gold" />
              <h2 className="text-[12px] font-bold text-navy">Résumé</h2>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3.5">
              {[
                { num: '8',  lbl: 'Non lues', color: '#C0392B' },
                { num: '24', lbl: 'Ce mois',  color: '#1A2B6B' },
                { num: '2',  lbl: 'Alertes',  color: '#C9922A' },
                { num: '3',  lbl: 'Messages', color: '#1A2B6B' },
              ].map((s) => (
                <div key={s.lbl} className="rounded-[8px] p-2.5 text-center" style={{ background: '#F4F6FB' }}>
                  <div className="text-[18px] font-extrabold" style={{ color: s.color }}>{s.num}</div>
                  <div className="text-[9px] text-muted mt-0.5">{s.lbl}</div>
                </div>
              ))}
            </div>
            <button className="w-full py-2.5 rounded-[7px] text-[11px] font-semibold text-navy border border-[#E8ECF4]" style={{ background: '#F4F6FB' }}>
              ✓ Tout marquer comme lu
            </button>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-[18px]">
            <div className="flex items-center gap-1.5 mb-3.5">
              <div className="w-[5px] h-[5px] rounded-full bg-gold" />
              <h2 className="text-[12px] font-bold text-navy">Par catégorie</h2>
            </div>
            {categories.map((c, i) => (
              <div
                key={c.label}
                className="flex items-center gap-2 py-2"
                style={{ borderBottom: i < categories.length - 1 ? '1px solid #F0F4F8' : 'none' }}
              >
                <div className="w-[8px] h-[8px] rounded-full shrink-0" style={{ background: c.color }} />
                <span className="text-[12px] text-navy flex-1">{c.label}</span>
                <span
                  className="text-[11px] font-bold"
                  style={{ color: c.gold ? '#C9922A' : c.red ? '#C0392B' : '#6B7A99' }}
                >
                  {c.count}
                </span>
              </div>
            ))}
          </div>

          {/* Quick settings */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-[18px]">
            <div className="flex items-center gap-1.5 mb-3.5">
              <div className="w-[5px] h-[5px] rounded-full bg-gold" />
              <h2 className="text-[12px] font-bold text-navy">Préférences rapides</h2>
            </div>
            {prefs.map((p, i) => (
              <div
                key={p.label}
                className="flex items-center gap-2 py-2.5"
                style={{ borderBottom: i < prefs.length - 1 ? '1px solid #F0F4F8' : 'none' }}
              >
                <span className="text-[14px] w-4 text-center">{p.icon}</span>
                <span className="text-[12px] text-navy flex-1">{p.label}</span>
                <button
                  onClick={() => toggle(i)}
                  className="relative w-[36px] h-[20px] rounded-[10px] shrink-0 transition-colors"
                  style={{
                    background: toggles[i]
                      ? (p.variant === 'gold' ? '#C9922A' : '#1A2B6B')
                      : '#E8ECF4',
                  }}
                >
                  <div
                    className="absolute top-[2px] w-[16px] h-[16px] rounded-full bg-white transition-transform"
                    style={{ transform: toggles[i] ? 'translateX(18px)' : 'translateX(2px)' }}
                  />
                </button>
              </div>
            ))}
            <button className="w-full mt-3 py-2 rounded-[7px] text-[11px] font-semibold text-navy border border-[#E8ECF4] bg-transparent hover:bg-tola-gray transition-colors">
              ⚙️ Paramètres complets →
            </button>
          </div>

          {/* Urgent */}
          <div className="rounded-[12px] p-4 border-[1.5px]" style={{ background: '#FDE8E8', borderColor: 'rgba(192,57,43,0.2)' }}>
            <p className="text-[12px] font-bold mb-1.5" style={{ color: '#C0392B' }}>⚠️ Action requise</p>
            <p className="text-[11px] leading-[1.6] mb-3" style={{ color: '#C0392B' }}>
              Date limite Grand Prix : <strong>20 mai 2025</strong> — Il vous reste 5 jours pour soumettre votre vidéo.
            </p>
            <button className="w-full py-2.5 rounded-[7px] text-[12px] font-bold text-white" style={{ background: '#C0392B' }}>
              Soumettre ma vidéo →
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

/* ── Sub-components ── */

function DateGroup({ label }: { label: string }) {
  return (
    <div
      className="px-5 py-2.5 text-[10px] font-bold text-muted uppercase tracking-[1.5px] border-b border-[#E8ECF4]"
      style={{ background: '#F4F6FB' }}
    >
      {label}
    </div>
  )
}

function NotifItem({
  type, avatarBg, avatarContent, badgeBg, badgeContent,
  time, tag, tagClass, tagColor,
  primaryBtn, primaryBtnBg, secondaryBtn,
  isRead = false,
  children,
}: {
  type: string
  avatarBg: string
  avatarContent: string
  badgeBg: string
  badgeContent: string
  time: string
  tag: string
  tagClass: string
  tagColor: string
  primaryBtn: string
  primaryBtnBg?: string
  secondaryBtn?: string
  isRead?: boolean
  children: React.ReactNode
}) {
  const s = typeStyle[type] ?? typeStyle.read
  return (
    <div
      className="group flex gap-3 px-5 py-3.5 border-b border-[#F0F4F8] cursor-pointer hover:bg-[#FAFBFD] transition-colors last:border-0"
      style={{ background: s.bg, borderLeft: `3px solid ${s.border}` }}
    >
      <div className="relative shrink-0">
        <div
          className="w-[40px] h-[40px] rounded-full flex items-center justify-center text-[14px] font-bold text-white"
          style={{ background: avatarBg }}
        >
          {avatarContent}
        </div>
        <div
          className="absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full border-2 border-white flex items-center justify-center text-[10px]"
          style={{ background: badgeBg }}
        >
          {badgeContent}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <p className={`text-[13px] leading-[1.5] mb-1 ${isRead ? 'text-muted' : 'text-navy'}`}>
          {children}
        </p>
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] text-muted">{time}</span>
          <span className="text-[9px] font-semibold px-2 py-0.5 rounded-[20px]" style={{ background: tagClass, color: tagColor }}>
            {tag}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 shrink-0">
        {s.dot && <div className="w-[8px] h-[8px] rounded-full" style={{ background: s.dot }} />}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="text-[10px] font-semibold px-2 py-1 rounded-[5px] text-white"
            style={{ background: primaryBtnBg ?? '#1A2B6B' }}
          >
            {primaryBtn}
          </button>
          {secondaryBtn ? (
            <button className="text-[10px] px-2 py-1 rounded-[5px] text-muted border border-[#E8ECF4] bg-white">
              {secondaryBtn}
            </button>
          ) : (
            <button className="text-[10px] px-2 py-1 rounded-[5px] text-muted border border-[#E8ECF4] bg-white">
              ✓
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function PreviewCard({
  thumbBg, thumbIcon, title, meta, bg, border, progress, progressColor,
}: {
  thumbBg: string
  thumbIcon: string
  title: string
  meta: string
  bg: string
  border: string
  progress?: number
  progressColor?: string
}) {
  return (
    <div
      className="flex gap-2.5 items-center mt-2 p-2.5 rounded-[8px]"
      style={{ background: bg, border: `1px solid ${border}` }}
    >
      <div
        className="w-[36px] h-[36px] rounded-[7px] flex items-center justify-center text-[16px] shrink-0"
        style={{ background: thumbBg }}
      >
        {thumbIcon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-semibold text-navy mb-0.5">{title}</p>
        <p className="text-[10px] text-muted">{meta}</p>
        {progress !== undefined && (
          <div className="mt-1.5 h-[3px] rounded-full w-[120px]" style={{ background: '#E8ECF4' }}>
            <div className="h-full rounded-full" style={{ width: `${progress}%`, background: progressColor ?? '#C9922A' }} />
          </div>
        )}
      </div>
    </div>
  )
}
