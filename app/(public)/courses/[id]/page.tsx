'use client';
import { useState } from 'react';
import Link from 'next/link';

const PHASES = [
  {
    id: 1,
    title: 'Fondements de la rhétorique',
    badge: 'Gratuit',
    lessons: [
      { icon: '▶', title: 'Introduction à la rhétorique', duration: '12 min', free: true },
      { icon: '▶', title: 'Histoire de l\'art oratoire', duration: '18 min', free: true },
      { icon: '📄', title: 'Les 3 piliers: ethos, pathos, logos', duration: '25 min', free: false },
    ],
  },
  {
    id: 2,
    title: 'Techniques avancées',
    badge: 'Avancé',
    lessons: [
      { icon: '▶', title: 'Figures de style et métaphores', duration: '30 min', free: false },
      { icon: '▶', title: 'La voix comme instrument', duration: '22 min', free: false },
      { icon: '📝', title: 'Exercice: discours improvisé', duration: '45 min', free: false },
    ],
  },
  {
    id: 3,
    title: 'Mise en pratique',
    badge: 'Pratique',
    lessons: [
      { icon: '▶', title: 'Analyse de grands discours', duration: '35 min', free: false },
      { icon: '🏆', title: 'Projet final: discours complet', duration: '60 min', free: false },
    ],
  },
];

const REVIEWS = [
  { name: 'Alexandre K.', avatar: 'AK', rating: 5, text: 'Formation exceptionnelle ! Les techniques sont directement applicables.', date: 'Il y a 3 jours' },
  { name: 'Marie L.', avatar: 'ML', rating: 5, text: 'Le professeur explique avec une clarté remarquable. Très satisfaite.', date: 'Il y a 1 semaine' },
  { name: 'Thomas D.', avatar: 'TD', rating: 4, text: 'Contenu riche et structuré. Quelques exercices pratiques en plus seraient parfaits.', date: 'Il y a 2 semaines' },
];

const RELATED = [
  { title: 'Leadership & Influence', instructor: 'Dr. Jean Moreau', price: '79€', imgBg: 'linear-gradient(135deg,#0D0D14,#1A2B6B)' },
  { title: 'Prise de Parole en Public', instructor: 'Anne Dupont', price: '85€', imgBg: 'linear-gradient(135deg,#1A2B6B,#6B7A99)' },
  { title: 'Storytelling Persuasif', instructor: 'Sarah Martin', price: '69€', imgBg: 'linear-gradient(135deg,#C9922A,#E8A83A)' },
];

function ContentSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 28, marginBottom: 20 }}>
      <h2 style={{ fontWeight: 800, color: '#1A2B6B', fontSize: 18, marginBottom: 20 }}>{title}</h2>
      {children}
    </div>
  );
}

export default function CourseDetailPage() {
  const [openPhases, setOpenPhases] = useState<Record<number, boolean>>({ 1: true });
  const [wishlisted, setWishlisted] = useState(false);

  const togglePhase = (id: number) => setOpenPhases(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{ minHeight: '100vh', background: '#F4F6FB' }}>

      {/* Breadcrumb */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '12px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: '#6B7A99' }}>
          <Link href="/" style={{ color: '#6B7A99', textDecoration: 'none' }}>Accueil</Link>
          <span>›</span>
          <Link href="/courses" style={{ color: '#6B7A99', textDecoration: 'none' }}>Formations</Link>
          <span>›</span>
          <span style={{ color: '#1A2B6B', fontWeight: 600 }}>L'Art de la Rhétorique Moderne</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 70%)', padding: '48px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
              <span style={{ background: '#C9922A', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 12px', borderRadius: 99 }}>Bestseller</span>
              <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: 11, padding: '3px 12px', borderRadius: 99 }}>Rhétorique</span>
              <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: 11, padding: '3px 12px', borderRadius: 99 }}>Avancé</span>
            </div>
            <h1 style={{ color: '#fff', fontSize: 30, fontWeight: 900, lineHeight: 1.3, marginBottom: 14 }}>L'Art de la Rhétorique Moderne</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>
              Maîtrisez les techniques des grands orateurs et développez votre capacité à convaincre, inspirer et captiver n'importe quel auditoire.
            </p>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 20 }}>
              {[['⭐', '4.9 (234 avis)'], ['👥', '1 847 étudiants'], ['🕐', '12h de contenu'], ['📋', '14 modules']].map(([icon, label], i) => (
                <span key={i} style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 5 }}>{icon} {label}</span>
              ))}
            </div>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>Créé par <span style={{ color: '#C9922A', fontWeight: 600 }}>Prof. Marie Dubois</span> • Mis à jour mars 2024</p>
          </div>

          {/* Enroll card — desktop shows here in hero */}
          <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
            <div style={{ height: 160, background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 99, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, cursor: 'pointer' }}>▶</div>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 4 }}>
                <span style={{ color: '#1A2B6B', fontSize: 28, fontWeight: 900 }}>89€</span>
                <span style={{ color: '#6B7A99', fontSize: 16, textDecoration: 'line-through' }}>149€</span>
                <span style={{ background: 'rgba(201,146,42,0.12)', color: '#C9922A', fontSize: 12, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>-40%</span>
              </div>
              <p style={{ color: '#C9922A', fontSize: 12, fontWeight: 600, marginBottom: 18 }}>⏰ Offre se termine dans 2 jours</p>
              <button style={{ width: '100%', background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontWeight: 800, fontSize: 15, cursor: 'pointer', marginBottom: 10 }}>
                S'inscrire maintenant
              </button>
              <button
                onClick={() => setWishlisted(w => !w)}
                style={{ width: '100%', background: wishlisted ? 'rgba(201,146,42,0.1)' : 'transparent', color: wishlisted ? '#C9922A' : '#6B7A99', border: `1px solid ${wishlisted ? '#C9922A' : '#e5e7eb'}`, borderRadius: 10, padding: '12px', fontWeight: 600, fontSize: 14, cursor: 'pointer', marginBottom: 16 }}
              >
                {wishlisted ? '♥ Dans la wishlist' : '♡ Ajouter à la wishlist'}
              </button>
              <p style={{ color: '#6B7A99', fontSize: 12, textAlign: 'center', marginBottom: 14 }}>Garantie satisfait ou remboursé 30 jours</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {['✓ Accès à vie', '✓ Certificat inclus', '✓ Ressources téléchargeables', '✓ Accès mobile & desktop'].map((item, i) => (
                  <span key={i} style={{ color: '#6B7A99', fontSize: 12 }}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px', display: 'grid', gridTemplateColumns: '1fr 380px', gap: 28, alignItems: 'start' }}>

        {/* Left */}
        <div>
          {/* What you'll learn */}
          <ContentSection title="Ce que vous allez apprendre">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {['Maîtriser les 3 piliers de la rhétorique', 'Développer un style oratoire personnel', 'Utiliser les figures de style efficacement', 'Gérer le stress et les émotions en public', 'Analyser et déconstruire les grands discours', 'Créer des discours mémorables et percutants'].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: '#C9922A', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span style={{ color: '#374151', fontSize: 13 }}>{item}</span>
                </div>
              ))}
            </div>
          </ContentSection>

          {/* Curriculum */}
          <ContentSection title="Programme du cours">
            <p style={{ color: '#6B7A99', fontSize: 13, marginBottom: 20 }}>3 phases • 14 modules • 12h de contenu</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {PHASES.map(phase => (
                <div key={phase.id} style={{ border: '1px solid #e5e7eb', borderRadius: 10, overflow: 'hidden' }}>
                  <button onClick={() => togglePhase(phase.id)} style={{ width: '100%', background: openPhases[phase.id] ? '#F4F6FB' : '#fff', border: 'none', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 8, background: openPhases[phase.id] ? 'linear-gradient(135deg,#1A2B6B,#C9922A)' : '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: openPhases[phase.id] ? '#fff' : '#6B7A99', fontWeight: 800, fontSize: 13 }}>{phase.id}</div>
                      <span style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14 }}>{phase.title}</span>
                      <span style={{ background: phase.badge === 'Gratuit' ? 'rgba(201,146,42,0.1)' : 'rgba(26,43,107,0.08)', color: phase.badge === 'Gratuit' ? '#C9922A' : '#1A2B6B', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>{phase.badge}</span>
                    </div>
                    <span style={{ color: '#6B7A99', fontSize: 18, transform: openPhases[phase.id] ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}>▾</span>
                  </button>
                  {openPhases[phase.id] && (
                    <div style={{ borderTop: '1px solid #e5e7eb' }}>
                      {phase.lessons.map((lesson, li) => (
                        <div key={li} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', borderBottom: li < phase.lessons.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span style={{ fontSize: 14 }}>{lesson.icon}</span>
                            <span style={{ color: lesson.free ? '#1A2B6B' : '#374151', fontSize: 13, fontWeight: lesson.free ? 600 : 400 }}>{lesson.title}</span>
                            {lesson.free && <span style={{ background: 'rgba(201,146,42,0.1)', color: '#C9922A', fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 99 }}>GRATUIT</span>}
                          </div>
                          <span style={{ color: '#6B7A99', fontSize: 12 }}>{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ContentSection>

          {/* Instructor */}
          <ContentSection title="Votre instructeur">
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ width: 72, height: 72, borderRadius: 99, background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 22, flexShrink: 0 }}>MD</div>
              <div>
                <h3 style={{ fontWeight: 800, color: '#1A2B6B', fontSize: 16, marginBottom: 4 }}>Prof. Marie Dubois</h3>
                <p style={{ color: '#6B7A99', fontSize: 13, marginBottom: 10 }}>Professeure de rhétorique & communication • 15 ans d'expérience</p>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#6B7A99', marginBottom: 12 }}>
                  <span>⭐ 4.9 note moyenne</span>
                  <span>👥 3 200 étudiants</span>
                  <span>📚 8 cours</span>
                </div>
                <p style={{ color: '#374151', fontSize: 13, lineHeight: 1.7 }}>Ancienne avocate et professeure à Sciences Po, Marie Dubois forme depuis 15 ans des leaders, managers et personnalités publiques à l'art de la communication persuasive.</p>
              </div>
            </div>
          </ContentSection>

          {/* Reviews */}
          <ContentSection title="Avis des étudiants">
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 24, marginBottom: 24 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: '#1A2B6B', lineHeight: 1 }}>4.9</div>
                <div style={{ color: '#C9922A', fontSize: 20, margin: '6px 0' }}>★★★★★</div>
                <div style={{ color: '#6B7A99', fontSize: 12 }}>Note du cours</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[5, 4, 3, 2, 1].map(star => {
                  const widths = [85, 10, 3, 1, 1];
                  const colors = ['#C9922A', '#1A2B6B', '#6B7A99', '#e5e7eb', '#e5e7eb'];
                  return (
                    <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#C9922A', fontSize: 12, width: 12 }}>{star}★</span>
                      <div style={{ flex: 1, height: 6, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden' }}>
                        <div style={{ width: `${widths[5 - star]}%`, height: '100%', background: colors[5 - star], borderRadius: 99 }} />
                      </div>
                      <span style={{ color: '#6B7A99', fontSize: 11, width: 28 }}>{widths[5 - star]}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {REVIEWS.map((rev, i) => (
                <div key={i} style={{ padding: '16px 0', borderBottom: i < REVIEWS.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 99, background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12 }}>{rev.avatar}</div>
                      <div>
                        <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 13, margin: 0 }}>{rev.name}</p>
                        <span style={{ color: '#C9922A', fontSize: 12 }}>{'★'.repeat(rev.rating)}</span>
                      </div>
                    </div>
                    <span style={{ color: '#6B7A99', fontSize: 11 }}>{rev.date}</span>
                  </div>
                  <p style={{ color: '#374151', fontSize: 13, margin: 0, lineHeight: 1.6 }}>{rev.text}</p>
                </div>
              ))}
            </div>
          </ContentSection>
        </div>

        {/* Right sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Progress widget */}
          <div style={{ background: 'linear-gradient(135deg,#1A2B6B,#101E4A)', borderRadius: 14, padding: 20 }}>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 6 }}>Votre progression</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>60% complété</span>
              <span style={{ color: '#C9922A', fontSize: 13 }}>8/12 modules</span>
            </div>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 99, overflow: 'hidden', marginBottom: 16 }}>
              <div style={{ width: '60%', height: '100%', background: 'linear-gradient(90deg,#C9922A,#E8A83A)', borderRadius: 99 }} />
            </div>
            <button style={{ width: '100%', background: 'linear-gradient(135deg,#C9922A,#E8A83A)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>▶ Continuer</button>
          </div>

          {/* Certificate widget */}
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 14, padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🏆</div>
            <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, marginBottom: 6 }}>Certificat de réussite</h4>
            <p style={{ color: '#6B7A99', fontSize: 12, marginBottom: 14 }}>Obtenez votre certificat reconnu en complétant tous les modules.</p>
            <div style={{ background: '#F4F6FB', borderRadius: 8, padding: '10px', fontSize: 12, color: '#6B7A99' }}>Reconnu par <strong style={{ color: '#1A2B6B' }}>500+</strong> entreprises partenaires</div>
          </div>

          {/* Related courses */}
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 14, padding: 20 }}>
            <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, margin: '0 0 16px' }}>Cours similaires</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {RELATED.map((item, i) => (
                <Link key={i} href="/courses" style={{ display: 'flex', gap: 12, alignItems: 'center', textDecoration: 'none' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 8, background: item.imgBg, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 12, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</p>
                    <p style={{ color: '#6B7A99', fontSize: 11, margin: 0 }}>{item.instructor}</p>
                  </div>
                  <span style={{ color: '#C9922A', fontWeight: 800, fontSize: 13, flexShrink: 0 }}>{item.price}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
