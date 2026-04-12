'use client'

import { useState } from 'react'

const TABS = [
  { id: 'overview',      label: 'Vue d\'ensemble' },
  { id: 'formations',    label: 'Formations' },
  { id: 'contests',      label: 'Concours' },
  { id: 'achievements',  label: 'Réalisations' },
  { id: 'activity',      label: 'Activité' },
  { id: 'connections',   label: 'Connexions', badge: 24 },
]

const skills = [
  { label: 'Prise de parole', gold: true },
  { label: 'Leadership',      gold: true },
  { label: 'Argumentation',   gold: true },
  { label: 'Rhétorique',      gold: false },
  { label: 'Écoute active',   gold: false },
  { label: 'Débat',           gold: false },
  { label: 'Communication non-verbale', gold: false },
  { label: 'Storytelling',    gold: false },
  { label: 'Négociation',     gold: false },
  { label: 'Présentation',    gold: false },
]

const formations = [
  { title: 'Maîtriser la prise de parole',  progress: 75, color: '#0E7A50' },
  { title: 'Leadership & Management',        progress: 45, color: '#C9922A' },
  { title: 'Débat avancé',                   progress: 20, color: '#1A2B6B' },
]

const achievements = [
  { icon: '🏆', label: '1er concours',   unlocked: true  },
  { icon: '🎯', label: '10 leçons',      unlocked: true  },
  { icon: '⭐', label: 'Note 5★',        unlocked: true  },
  { icon: '🔥', label: '7j consécutifs', unlocked: true  },
  { icon: '💎', label: 'TOLA Pro',       unlocked: false },
  { icon: '🌍', label: 'Top 10 mondial', unlocked: false },
  { icon: '📜', label: '3 certifiés',    unlocked: false },
  { icon: '🚀', label: 'Phase 3',        unlocked: false },
]

const activityFeed = [
  { icon: '✅', text: 'Terminé le module "Introduction au leadership"', time: 'Il y a 2 heures',    color: '#0E7A50' },
  { icon: '🏆', text: 'Classé 3ème au Tournoi Régional de Débat',       time: 'Il y a 1 jour',      color: '#C9922A' },
  { icon: '💬', text: 'Posté un commentaire dans le forum Communauté',  time: 'Il y a 2 jours',     color: '#1A2B6B' },
  { icon: '📜', text: 'Obtenu le certificat "Phase 1 — Fondations"',    time: 'Il y a 1 semaine',   color: '#C9922A' },
  { icon: '🎓', text: 'Commencé le cours "Débat avancé"',               time: 'Il y a 2 semaines',  color: '#1A2B6B' },
]

const connections = [
  { initials: 'MA', name: 'Marie Asante',   role: 'Étudiante · Phase 2' },
  { initials: 'KO', name: 'Kofi Owusu',     role: 'Étudiant · Phase 1' },
  { initials: 'FB', name: 'Fatou Balde',    role: 'Étudiante · Phase 3' },
]

const contests = [
  { title: 'Tournoi National de Débat',  status: 'Inscrit',        statusColor: '#0E7A50', date: '15 Mai 2025' },
  { title: 'Challenge Leadership',       status: 'En attente',     statusColor: '#C9922A', date: '28 Mai 2025' },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen" style={{ background: '#F4F6FB' }}>
      {/* Banner */}
      <div
        className="relative h-[180px] flex items-end px-6 pb-4"
        style={{ background: 'linear-gradient(135deg, #0D0D14 0%, #1A2B6B 50%, #0D0D14 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: 'radial-gradient(circle at 30% 50%, #1A2B6B 0%, transparent 60%)' }}
        />
        <button
          className="relative ml-auto text-[11px] font-semibold px-3 py-1.5 rounded-[6px] border border-white/20 text-white/60 hover:text-white/80 transition-colors"
        >
          Modifier la bannière
        </button>
      </div>

      {/* Profile Header */}
      <div className="bg-white border-b border-[#E8ECF4] px-6 pb-0">
        <div className="flex items-end gap-4 -mt-11 pb-4">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div
              className="w-[88px] h-[88px] rounded-full flex items-center justify-center text-[28px] font-extrabold text-white border-[3px] border-white"
              style={{ background: 'linear-gradient(135deg, #1A2B6B, #C9922A)' }}
            >
              JD
            </div>
            <span className="absolute bottom-1 right-1 w-[14px] h-[14px] rounded-full bg-[#0E7A50] border-2 border-white" />
          </div>

          {/* Name + tags */}
          <div className="flex-1 pt-10">
            <h1 className="text-[20px] font-bold text-navy">Jean Dupont</h1>
            <p className="text-[12px] text-muted mt-0.5">Étudiant TOLA · Membre depuis 2023</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-[20px]" style={{ background: 'rgba(201,146,42,0.1)', color: '#C9922A' }}>
                🚀 TOLA Pro
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-[20px]" style={{ background: 'rgba(14,122,80,0.1)', color: '#0E7A50' }}>
                ✅ Phase 1 Certifié
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-[20px]" style={{ background: 'rgba(26,43,107,0.1)', color: '#1A2B6B' }}>
                🇧🇯 Bénin
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-[20px]" style={{ background: 'rgba(128,0,128,0.1)', color: '#800080' }}>
                Promo 2025
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-12">
            <button
              className="text-[12px] font-semibold px-4 py-2 rounded-[8px] text-white"
              style={{ background: 'linear-gradient(135deg, #1A2B6B, #C9922A)' }}
            >
              Modifier
            </button>
            <button
              className="text-[12px] font-semibold px-4 py-2 rounded-[8px] text-navy border border-[#E8ECF4] hover:bg-tola-gray transition-colors"
            >
              Partager
            </button>
            <button
              className="w-[36px] h-[36px] rounded-[8px] text-muted border border-[#E8ECF4] flex items-center justify-center hover:bg-tola-gray transition-colors"
            >
              ⚙️
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 -mb-px">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-[13px] font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-navy text-navy'
                  : 'border-transparent text-muted hover:text-navy'
              }`}
            >
              {tab.label}
              {tab.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-[10px] bg-[rgba(26,43,107,0.1)] text-navy">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="px-6 py-5 grid gap-5" style={{ gridTemplateColumns: '1fr 300px' }}>

        {/* Left column */}
        <div className="flex flex-col gap-5">

          {/* Bio */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <h2 className="text-[14px] font-bold text-navy mb-3">À propos</h2>
            <p className="text-[13px] text-muted leading-[1.7]">
              Étudiant passionné par la communication et le leadership. Je me prépare à devenir un leader
              capable d'inspirer et de mobiliser les autres. Actuellement en Phase 2 du programme TOLA,
              je développe mes compétences en débat et en prise de parole en public.
            </p>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <h2 className="text-[14px] font-bold text-navy mb-3">Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.label}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-[20px]"
                  style={
                    skill.gold
                      ? { background: 'rgba(201,146,42,0.1)', color: '#C9922A' }
                      : { background: '#F4F6FB', color: '#6B7A99' }
                  }
                >
                  {skill.gold ? '★ ' : ''}{skill.label}
                </span>
              ))}
            </div>
          </div>

          {/* Formations */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <h2 className="text-[14px] font-bold text-navy mb-4">Formations en cours</h2>
            <div className="flex flex-col gap-4">
              {formations.map((f) => (
                <div key={f.title}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[13px] font-semibold text-navy">{f.title}</span>
                    <span className="text-[11px] font-bold" style={{ color: f.color }}>{f.progress}%</span>
                  </div>
                  <div className="h-[6px] bg-[#E8ECF4] rounded-full">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${f.progress}%`, background: f.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <h2 className="text-[14px] font-bold text-navy mb-4">Réalisations</h2>
            <div className="grid grid-cols-4 gap-3">
              {achievements.map((a) => (
                <div
                  key={a.label}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-[10px] border text-center ${
                    a.unlocked ? 'border-[#E8ECF4]' : 'border-[#E8ECF4] opacity-40'
                  }`}
                  style={a.unlocked ? { background: 'rgba(14,122,80,0.04)' } : { background: '#F4F6FB' }}
                >
                  <span className="text-[22px]">{a.icon}</span>
                  <span className="text-[10px] font-semibold text-navy">{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <h2 className="text-[14px] font-bold text-navy mb-4">Activité récente</h2>
            <div className="flex flex-col gap-3">
              {activityFeed.map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div
                    className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[13px] shrink-0"
                    style={{ background: `${item.color}18` }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] text-navy">{item.text}</p>
                    <span className="text-[10px] text-muted">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-5">

          {/* Ring progress */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5 text-center">
            <h2 className="text-[13px] font-bold text-navy mb-4">Parcours global</h2>
            <div className="relative w-[120px] h-[120px] mx-auto mb-4">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#E8ECF4" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50 * 0.35} ${2 * Math.PI * 50 * 0.65}`}
                />
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1A2B6B" />
                    <stop offset="100%" stopColor="#C9922A" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[24px] font-extrabold text-navy">35%</span>
                <span className="text-[9px] text-muted">Complété</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: '12', label: 'Leçons' },
                { value: '3',  label: 'Certifs' },
                { value: '850', label: 'Points' },
                { value: '#12', label: 'Rang' },
              ].map((stat) => (
                <div key={stat.label} className="bg-tola-gray rounded-[8px] py-2.5 px-2">
                  <div className="text-[16px] font-extrabold text-navy">{stat.value}</div>
                  <div className="text-[10px] text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate */}
          <div
            className="rounded-[12px] p-5 text-white"
            style={{ background: 'linear-gradient(135deg, #101E4A, #1A2B6B)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[20px]">📜</span>
              <h2 className="text-[13px] font-bold">Certificat obtenu</h2>
            </div>
            <p className="text-[12px] text-white/70 mb-1">Phase 1 — Fondations</p>
            <p className="text-[10px] text-white/40 mb-4">Délivré le 15 Mars 2025</p>
            <button className="w-full text-[11px] font-bold py-2 rounded-[8px] border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-colors">
              Voir le certificat
            </button>
          </div>

          {/* Connections */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[13px] font-bold text-navy">Connexions</h2>
              <span className="text-[11px] font-semibold text-gold">Voir tout (24)</span>
            </div>
            <div className="flex flex-col gap-3">
              {connections.map((c) => (
                <div key={c.initials} className="flex items-center gap-2.5">
                  <div
                    className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                    style={{ background: 'linear-gradient(135deg, #1A2B6B, #C9922A)' }}
                  >
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-navy truncate">{c.name}</p>
                    <p className="text-[10px] text-muted">{c.role}</p>
                  </div>
                  <button className="text-[10px] font-bold px-2 py-1 rounded-[6px] border border-[#E8ECF4] text-navy hover:bg-tola-gray transition-colors shrink-0">
                    Message
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Concours */}
          <div className="bg-white rounded-[12px] border border-[#E8ECF4] p-5">
            <h2 className="text-[13px] font-bold text-navy mb-4">Concours à venir</h2>
            <div className="flex flex-col gap-3">
              {contests.map((c) => (
                <div key={c.title} className="p-3 rounded-[10px] border border-[#E8ECF4] bg-tola-gray">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-[12px] font-semibold text-navy flex-1 pr-2">{c.title}</p>
                    <span
                      className="text-[9px] font-bold px-1.5 py-0.5 rounded-[6px] text-white shrink-0"
                      style={{ background: c.statusColor }}
                    >
                      {c.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted">📅 {c.date}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
