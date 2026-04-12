'use client';
import { useState } from 'react';

const TABS = ['À propos', 'Formations', 'Certifications', 'Palmarès', 'Témoignages'];

const ACHIEVEMENTS = [
  { icon: '🥇', label: 'Champion National', color: '#C9922A' },
  { icon: '🎤', label: 'Grand Orateur', color: '#1A2B6B' },
  { icon: '🏅', label: 'Top Rhéteur', color: '#C9922A' },
  { icon: '⭐', label: 'Excellence', color: '#1A2B6B' },
  { icon: '🔥', label: 'Série 30j', color: '#C9922A' },
  { icon: '📚', label: '10 Cours', color: '#1A2B6B' },
  { icon: '💬', label: 'Mentor', color: '#C9922A' },
  { icon: '🎯', label: 'Précision', color: '#1A2B6B' },
];

const CONTESTS = [
  { rank: 1, name: 'Grand Prix d\'Éloquence 2024', medal: '🥇', date: 'Mars 2024' },
  { rank: 2, name: 'Championnat Rhétorique', medal: '🥈', date: 'Jan 2024' },
  { rank: 3, name: 'Tournoi de Débat National', medal: '🥉', date: 'Nov 2023' },
];

const TESTIMONIALS = [
  { name: 'Marie Dupont', role: 'Instructeure', avatar: 'MD', text: 'Alexandre est l\'un des meilleurs étudiants que j\'aie eu. Sa progression est remarquable.', rating: 5 },
  { name: 'Thomas Bernard', role: 'Pair', avatar: 'TB', text: 'Incroyable orateur ! Ses interventions sont toujours captivantes et bien structurées.', rating: 5 },
];

const SIMILAR = [
  { name: 'Sophie M.', role: 'Rhétoricienne', avatar: 'SM', score: '94%' },
  { name: 'Lucas P.', role: 'Débatteur', avatar: 'LP', score: '91%' },
  { name: 'Emma R.', role: 'Communicante', avatar: 'ER', score: '88%' },
];

export default function PublicProfilePage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{ minHeight: '100vh', background: '#F4F6FB' }}>

      {/* Banner */}
      <div style={{ height: 220, background: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 50%,#C9922A 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(201,146,42,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 30%, rgba(26,43,107,0.3) 0%, transparent 50%)' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ background: 'rgba(201,146,42,0.2)', border: '1px solid rgba(201,146,42,0.4)', color: '#E8A83A', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 99 }}>🏆 Champion Éloquence 2024</span>
            <span style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)', fontSize: 12, padding: '4px 12px', borderRadius: 99 }}>Niveau Expert</span>
          </div>
          <button style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: 8, padding: '8px 16px', fontSize: 13, cursor: 'pointer' }}>✉ Contacter</button>
        </div>
      </div>

      {/* Profile header */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 28, alignItems: 'start' }}>

          {/* Left: avatar + info */}
          <div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', marginTop: -48, marginBottom: 24, position: 'relative' }}>
              <div style={{ width: 100, height: 100, borderRadius: 99, background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 34, flexShrink: 0, position: 'relative' }}>
                AK
                <div style={{ position: 'absolute', bottom: 2, right: 2, width: 22, height: 22, borderRadius: 99, background: '#C9922A', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>🏆</div>
              </div>
              <div style={{ marginBottom: 8 }}>
                <h1 style={{ fontWeight: 900, color: '#1A2B6B', fontSize: 24, margin: '0 0 4px' }}>Alexandre Kouassi</h1>
                <p style={{ color: '#6B7A99', fontSize: 14, margin: '0 0 8px' }}>Champion d'Éloquence • Rhéteur Expert • Mentor</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Rhétorique', 'Leadership', 'Éloquence', 'Débat'].map(tag => (
                    <span key={tag} style={{ background: 'rgba(26,43,107,0.08)', color: '#1A2B6B', fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 2, background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 4, marginBottom: 24, flexWrap: 'wrap' }}>
              {TABS.map((tab, i) => (
                <button key={i} onClick={() => setActiveTab(i)} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, background: activeTab === i ? '#1A2B6B' : 'transparent', color: activeTab === i ? '#fff' : '#6B7A99' }}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === 0 && (
              <div>
                {/* Bio */}
                <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 24, marginBottom: 20 }}>
                  <h3 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 15, marginBottom: 12 }}>À propos</h3>
                  <p style={{ color: '#374151', fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>
                    Passionné par l'art de la parole depuis l'adolescence, Alexandre est aujourd'hui l'un des rhéteurs les plus respectés de sa génération. Champion national d'éloquence 2024, il partage sa passion à travers des formations d'exception.
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['Aristotle Method', 'Socratic Debate', 'Narrative Structure', 'Voice Mastery', 'Body Language'].map(skill => (
                      <span key={skill} style={{ background: 'rgba(201,146,42,0.1)', color: '#C9922A', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 99, border: '1px solid rgba(201,146,42,0.2)' }}>{skill}</span>
                    ))}
                  </div>
                </div>

                {/* Certification spotlight */}
                <div style={{ background: 'linear-gradient(135deg,#1A2B6B,#101E4A)', borderRadius: 14, padding: 24, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 4 }}>Certification récente</p>
                    <h4 style={{ color: '#fff', fontWeight: 800, fontSize: 16, marginBottom: 4 }}>Maître Rhéteur TOLA</h4>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Obtenu le 15 mars 2024 • Score: 97/100</p>
                  </div>
                  <div style={{ background: 'rgba(201,146,42,0.15)', border: '1px solid rgba(201,146,42,0.3)', borderRadius: 10, padding: '12px 20px', textAlign: 'center' }}>
                    <div style={{ fontSize: 28 }}>🏆</div>
                    <div style={{ color: '#C9922A', fontSize: 12, fontWeight: 700 }}>Certifié</div>
                  </div>
                </div>

                {/* Achievements */}
                <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 24, marginBottom: 20 }}>
                  <h3 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 15, marginBottom: 16 }}>Succès & Récompenses</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
                    {ACHIEVEMENTS.map((ach, i) => (
                      <div key={i} style={{ background: '#F4F6FB', borderRadius: 10, padding: '14px 8px', textAlign: 'center', border: `1px solid ${ach.color}20` }}>
                        <div style={{ fontSize: 24, marginBottom: 6 }}>{ach.icon}</div>
                        <div style={{ fontSize: 11, color: ach.color, fontWeight: 700 }}>{ach.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 3 && (
              <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 24 }}>
                <h3 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 15, marginBottom: 16 }}>Palmarès des concours</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {CONTESTS.map((c, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: '#F4F6FB', borderRadius: 10, border: i === 0 ? '1px solid rgba(201,146,42,0.3)' : '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <span style={{ fontSize: 22 }}>{c.medal}</span>
                        <div>
                          <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, margin: 0 }}>{c.name}</p>
                          <p style={{ color: '#6B7A99', fontSize: 12, margin: 0 }}>{c.date}</p>
                        </div>
                      </div>
                      <span style={{ background: i === 0 ? '#C9922A' : '#e5e7eb', color: i === 0 ? '#fff' : '#6B7A99', fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>#{c.rank}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 99, background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13 }}>{t.avatar}</div>
                      <div>
                        <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, margin: 0 }}>{t.name}</p>
                        <p style={{ color: '#6B7A99', fontSize: 12, margin: 0 }}>{t.role}</p>
                      </div>
                      <span style={{ marginLeft: 'auto', color: '#C9922A' }}>{'★'.repeat(t.rating)}</span>
                    </div>
                    <p style={{ color: '#374151', fontSize: 13, lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>"{t.text}"</p>
                  </div>
                ))}
              </div>
            )}

            {(activeTab === 1 || activeTab === 2) && (
              <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 24, textAlign: 'center', color: '#6B7A99' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📚</div>
                <p style={{ fontWeight: 600 }}>Contenu à venir</p>
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 24 }}>

            {/* Stats */}
            <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
              <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 13, margin: '0 0 14px', textTransform: 'uppercase', letterSpacing: 1 }}>Statistiques</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { v: '98%', l: 'Score moyen', color: '#C9922A' },
                  { v: '#1', l: 'Classement', color: '#1A2B6B' },
                  { v: '12', l: 'Cours terminés', color: '#1A2B6B' },
                  { v: '8', l: 'Certifications', color: '#C9922A' },
                  { v: '247', l: 'Connexions', color: '#1A2B6B' },
                  { v: '30j🔥', l: 'Série active', color: '#C9922A' },
                ].map((s, i) => (
                  <div key={i} style={{ background: '#F4F6FB', borderRadius: 10, padding: '12px 14px', textAlign: 'center' }}>
                    <div style={{ color: s.color, fontSize: 18, fontWeight: 800 }}>{s.v}</div>
                    <div style={{ color: '#6B7A99', fontSize: 11, marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common connections */}
            <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
              <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 13, margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: 1 }}>Connexions communes</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['Marie D.', 'Jean M.', 'Sophie K.'].map((name, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ width: 32, height: 32, borderRadius: 99, background: `linear-gradient(135deg,${i % 2 === 0 ? '#1A2B6B,#C9922A' : '#C9922A,#E8A83A'})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11 }}>{name.split(' ').map(n => n[0]).join('')}</div>
                    <span style={{ color: '#374151', fontSize: 13, fontWeight: 600 }}>{name}</span>
                  </div>
                ))}
              </div>
              <button style={{ width: '100%', background: 'transparent', border: '1px solid #e5e7eb', color: '#6B7A99', borderRadius: 8, padding: '8px', fontSize: 12, cursor: 'pointer', marginTop: 12 }}>Voir toutes les connexions</button>
            </div>

            {/* Similar profiles */}
            <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
              <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 13, margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: 1 }}>Profils similaires</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {SIMILAR.map((p, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 99, background: 'linear-gradient(135deg,#1A2B6B,#6B7A99)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11 }}>{p.avatar}</div>
                      <div>
                        <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 13, margin: 0 }}>{p.name}</p>
                        <p style={{ color: '#6B7A99', fontSize: 11, margin: 0 }}>{p.role}</p>
                      </div>
                    </div>
                    <button style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', color: '#fff', border: 'none', borderRadius: 6, padding: '4px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Voir</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Share widget */}
            <div style={{ background: 'linear-gradient(135deg,#1A2B6B,#101E4A)', borderRadius: 14, padding: 20 }}>
              <h4 style={{ fontWeight: 700, color: '#fff', fontSize: 13, margin: '0 0 12px' }}>Partager ce profil</h4>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: 8, padding: '8px', fontSize: 12, cursor: 'pointer' }}>📋 Copier</button>
                <button style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: 8, padding: '8px', fontSize: 12, cursor: 'pointer' }}>🔗 LinkedIn</button>
                <button style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: 8, padding: '8px', fontSize: 12, cursor: 'pointer' }}>🐦 Twitter</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
