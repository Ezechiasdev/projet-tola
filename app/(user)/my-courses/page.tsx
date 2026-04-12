'use client';
import { useState } from 'react';
import Link from 'next/link';

const TABS = [
  { label: 'Tous mes cours', count: 3 },
  { label: 'En cours', count: 1 },
  { label: 'Complétés', count: 1 },
  { label: 'Non démarrés', count: 1 },
  { label: 'Certificats', count: 1 },
  { label: 'Wishlist', count: 4 },
];

const COURSES = [
  {
    id: 1,
    status: 'active',
    badge: 'En cours',
    badgeBg: '#1A2B6B',
    badgeColor: '#fff',
    imgBg: 'linear-gradient(135deg,#1A2B6B 0%,#C9922A 100%)',
    imgLabel: 'Rhétorique',
    title: "L'Art de la Rhétorique Moderne",
    instructor: 'Prof. Marie Dubois',
    tags: ['Communication', 'Leadership'],
    progress: 60,
    modules: '8/12 modules',
    time: '4h restantes',
    nextLesson: 'Module 9: Figures de style',
    btnLabel: 'Continuer',
    btnStyle: { background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', color: '#fff' },
  },
  {
    id: 2,
    status: 'completed',
    badge: 'Certifié',
    badgeBg: '#C9922A',
    badgeColor: '#fff',
    imgBg: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 100%)',
    imgLabel: 'Art Oratoire',
    title: "Maîtrise de l'Art Oratoire",
    instructor: 'Dr. Jean Moreau',
    tags: ['Éloquence', 'Performance'],
    progress: 100,
    modules: '12/12 modules',
    time: 'Terminé',
    nextLesson: 'Cours terminé avec succès',
    btnLabel: 'Voir certificat',
    btnStyle: { background: 'rgba(201,146,42,0.15)', color: '#C9922A', border: '1px solid #C9922A' },
  },
  {
    id: 3,
    status: 'not-started',
    badge: 'Non démarré',
    badgeBg: '#F4F6FB',
    badgeColor: '#6B7A99',
    imgBg: 'linear-gradient(135deg,#C9922A 0%,#E8A83A 100%)',
    imgLabel: 'Storytelling',
    title: 'Storytelling & Narration Persuasive',
    instructor: 'Sarah Martin',
    tags: ['Créativité', 'Marketing'],
    progress: 0,
    modules: '0/10 modules',
    time: '6h de contenu',
    nextLesson: 'Module 1: Fondements narratifs',
    btnLabel: 'Commencer',
    btnStyle: { background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', color: '#fff' },
  },
];

const WISHLIST = [
  { title: 'Leadership Authentique', instructor: 'Dr. Paul Leroy', price: '89€', imgBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)' },
  { title: 'Intelligence Émotionnelle', instructor: 'Anne Dupont', price: '79€', imgBg: 'linear-gradient(135deg,#C9922A,#E8A83A)' },
  { title: 'Négociation Avancée', instructor: 'Marc Bernard', price: '99€', imgBg: 'linear-gradient(135deg,#0D0D14,#1A2B6B)' },
  { title: 'Gestion du Stress', instructor: 'Dr. Claire Morel', price: '69€', imgBg: 'linear-gradient(135deg,#1A2B6B,#6B7A99)' },
];

const LEARNING_PATH = [
  { phase: 1, label: 'Fondamentaux', status: 'done' },
  { phase: 2, label: 'Intermédiaire', status: 'done' },
  { phase: 3, label: 'Avancé', status: 'active' },
  { phase: 4, label: 'Expert', status: 'pending' },
];

const RECOMMENDED = [
  { title: 'Prise de parole en public', instructor: 'Dr. Marie Dubois', duration: '8h', imgBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)' },
  { title: 'Influence & Persuasion', instructor: 'Prof. Jean Moreau', duration: '6h', imgBg: 'linear-gradient(135deg,#C9922A,#E8A83A)' },
  { title: 'Communication Non-Verbale', instructor: 'Sarah Martin', duration: '5h', imgBg: 'linear-gradient(135deg,#0D0D14,#1A2B6B)' },
];

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const DAY_DONE = [true, true, true, false, false, false, false];

export default function MyCoursesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeView, setActiveView] = useState<'grid' | 'list'>('grid');

  return (
    <div style={{ minHeight: '100vh', background: '#F4F6FB' }}>

      {/* Hero strip */}
      <div style={{ background: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 60%,#C9922A 100%)', padding: '40px 32px 36px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 20, marginBottom: 28 }}>
            <div>
              <p style={{ color: '#C9922A', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Mon espace apprentissage</p>
              <h1 style={{ color: '#fff', fontSize: 28, fontWeight: 800, margin: 0 }}>Mes Cours</h1>
            </div>
            <Link href="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#C9922A,#E8A83A)', color: '#fff', padding: '10px 20px', borderRadius: 8, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
              + Explorer les cours
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[{ value: '3', label: 'Cours inscrits' }, { value: '1', label: 'Certifié' }, { value: '24h', label: 'Temps total' }, { value: '92%', label: 'Meilleur score' }].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 24px', textAlign: 'center', minWidth: 100 }}>
                <div style={{ color: '#C9922A', fontSize: 22, fontWeight: 800 }}>{s.value}</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Global progress */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '20px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div>
              <span style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 15 }}>Progression globale</span>
              <span style={{ color: '#6B7A99', fontSize: 13, marginLeft: 12 }}>35% complété</span>
            </div>
            <div style={{ display: 'flex', gap: 20, fontSize: 13, color: '#6B7A99' }}>
              <span><span style={{ color: '#1A2B6B', fontWeight: 700 }}>8</span> modules OK</span>
              <span><span style={{ color: '#6B7A99', fontWeight: 700 }}>16</span> restants</span>
              <span><span style={{ color: '#C9922A', fontWeight: 700 }}>3</span> quiz réussis</span>
            </div>
          </div>
          <div style={{ height: 10, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: '35%', height: '100%', background: 'linear-gradient(90deg,#1A2B6B,#C9922A)', borderRadius: 99 }} />
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 28, alignItems: 'start' }}>

        {/* Left column */}
        <div>
          {/* Tabs */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '4px', display: 'flex', gap: 2, marginBottom: 16, flexWrap: 'wrap' }}>
            {TABS.map((tab, i) => (
              <button key={i} onClick={() => setActiveTab(i)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, background: activeTab === i ? '#1A2B6B' : 'transparent', color: activeTab === i ? '#fff' : '#6B7A99', display: 'flex', alignItems: 'center', gap: 6 }}>
                {tab.label}
                <span style={{ background: activeTab === i ? 'rgba(255,255,255,0.2)' : '#F4F6FB', color: activeTab === i ? '#fff' : '#6B7A99', borderRadius: 99, padding: '1px 7px', fontSize: 11 }}>{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Toolbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontSize: 13, color: '#6B7A99' }}>3 cours trouvés</span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <select style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '6px 12px', fontSize: 13, color: '#1A2B6B', background: '#fff', cursor: 'pointer' }}>
                <option>Trier par: Récent</option>
                <option>Trier par: Progression</option>
                <option>Trier par: Nom</option>
              </select>
              <button onClick={() => setActiveView('grid')} style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: activeView === 'grid' ? '#1A2B6B' : '#fff', color: activeView === 'grid' ? '#fff' : '#6B7A99', cursor: 'pointer' }}>▦</button>
              <button onClick={() => setActiveView('list')} style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: activeView === 'list' ? '#1A2B6B' : '#fff', color: activeView === 'list' ? '#fff' : '#6B7A99', cursor: 'pointer' }}>≡</button>
            </div>
          </div>

          {/* Continue banner */}
          <div style={{ background: 'linear-gradient(135deg,#1A2B6B 0%,#101E4A 100%)', borderRadius: 12, padding: '20px 24px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(201,146,42,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>▶</div>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, margin: '0 0 3px' }}>Continuer où vous vous étiez arrêté</p>
                <p style={{ color: '#fff', fontWeight: 700, fontSize: 15, margin: '0 0 2px' }}>Module 9: Figures de style avancées</p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, margin: 0 }}>L'Art de la Rhétorique Moderne • 45 min restantes</p>
              </div>
            </div>
            <button style={{ background: 'linear-gradient(135deg,#C9922A,#E8A83A)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>▶ Reprendre</button>
          </div>

          {/* Course cards */}
          <div style={{ display: activeView === 'grid' ? 'grid' : 'flex', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
            {COURSES.map(course => (
              <CourseCard key={course.id} course={course} view={activeView} />
            ))}
          </div>

          {/* Certificates */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1A2B6B', marginBottom: 16 }}>Mes Certificats</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ background: '#fff', border: '2px solid #C9922A', borderRadius: 12, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ background: 'rgba(201,146,42,0.12)', borderRadius: 8, padding: '6px 10px', fontSize: 20 }}>🏆</div>
                  <span style={{ background: '#C9922A', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>Obtenu</span>
                </div>
                <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, marginBottom: 4 }}>Maîtrise de l'Art Oratoire</p>
                <p style={{ color: '#6B7A99', fontSize: 12, marginBottom: 14 }}>Délivré le 15 mars 2024</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={{ flex: 1, background: 'linear-gradient(135deg,#C9922A,#E8A83A)', color: '#fff', border: 'none', borderRadius: 8, padding: '8px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Télécharger</button>
                  <button style={{ flex: 1, background: 'transparent', color: '#6B7A99', border: '1px solid #e5e7eb', borderRadius: 8, padding: '8px', fontSize: 12, cursor: 'pointer' }}>Partager</button>
                </div>
              </div>
              <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 20, opacity: 0.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ background: '#F4F6FB', borderRadius: 8, padding: '6px 10px', fontSize: 20 }}>🔒</div>
                  <span style={{ background: '#F4F6FB', color: '#6B7A99', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>60% restant</span>
                </div>
                <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, marginBottom: 4 }}>L'Art de la Rhétorique Moderne</p>
                <p style={{ color: '#6B7A99', fontSize: 12, marginBottom: 14 }}>Continuez à progresser pour débloquer</p>
                <div style={{ height: 6, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: '40%', height: '100%', background: 'linear-gradient(90deg,#1A2B6B,#C9922A)', borderRadius: 99 }} />
                </div>
              </div>
            </div>
          </div>

          {/* Wishlist */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1A2B6B', margin: 0 }}>Ma Wishlist <span style={{ background: '#C9922A', color: '#fff', fontSize: 11, padding: '2px 8px', borderRadius: 99, marginLeft: 8 }}>4</span></h3>
              <button style={{ background: 'transparent', border: 'none', color: '#C9922A', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Voir tout →</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
              {WISHLIST.map((item, i) => (
                <div key={i} style={{ background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
                  <div style={{ height: 80, background: item.imgBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 28 }}>♥</span>
                  </div>
                  <div style={{ padding: '10px 12px' }}>
                    <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 12, marginBottom: 2, lineHeight: 1.4 }}>{item.title}</p>
                    <p style={{ color: '#6B7A99', fontSize: 11, marginBottom: 8 }}>{item.instructor}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#C9922A', fontWeight: 800, fontSize: 13 }}>{item.price}</span>
                      <button style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)', color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 11, cursor: 'pointer' }}>Inscrire</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Weekly goal */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
            <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, margin: '0 0 16px' }}>Objectif hebdomadaire</h4>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <svg width={110} height={110} viewBox="0 0 110 110">
                <circle cx={55} cy={55} r={46} fill="none" stroke="#e5e7eb" strokeWidth={8} />
                <circle cx={55} cy={55} r={46} fill="none" stroke="url(#wg-grad)" strokeWidth={8} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 46 * 0.6} ${2 * Math.PI * 46}`} strokeDashoffset={0} transform="rotate(-90 55 55)" />
                <defs>
                  <linearGradient id="wg-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1A2B6B" />
                    <stop offset="100%" stopColor="#C9922A" />
                  </linearGradient>
                </defs>
                <text x={55} y={50} textAnchor="middle" fill="#1A2B6B" fontSize={18} fontWeight={800}>3h</text>
                <text x={55} y={67} textAnchor="middle" fill="#6B7A99" fontSize={12}>sur 5h</text>
              </svg>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              {DAYS.map((d, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, marginBottom: 4, background: DAY_DONE[i] ? 'linear-gradient(135deg,#1A2B6B,#C9922A)' : '#F4F6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: DAY_DONE[i] ? '#fff' : '#6B7A99', fontWeight: 600 }}>
                    {DAY_DONE[i] ? '✓' : ''}
                  </div>
                  <div style={{ fontSize: 11, color: '#6B7A99' }}>{d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Learning path */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
            <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, margin: '0 0 16px' }}>Parcours d'apprentissage</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {LEARNING_PATH.map((phase, i) => {
                const isDone = phase.status === 'done';
                const isActive = phase.status === 'active';
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 32, height: 32, borderRadius: 99, flexShrink: 0, background: isDone ? 'linear-gradient(135deg,#1A2B6B,#C9922A)' : isActive ? '#fff' : '#F4F6FB', border: isActive ? '2px solid #C9922A' : isDone ? 'none' : '2px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDone ? '#fff' : isActive ? '#C9922A' : '#6B7A99', fontWeight: 800, fontSize: 13, zIndex: 1 }}>
                        {isDone ? '✓' : phase.phase}
                      </div>
                      {i < LEARNING_PATH.length - 1 && <div style={{ width: 2, height: 28, background: isDone ? 'linear-gradient(#1A2B6B,#C9922A)' : '#e5e7eb' }} />}
                    </div>
                    <div style={{ paddingTop: 6, paddingBottom: 14 }}>
                      <p style={{ fontWeight: 700, color: isDone ? '#1A2B6B' : isActive ? '#C9922A' : '#6B7A99', fontSize: 13, margin: '0 0 2px' }}>Phase {phase.phase}: {phase.label}</p>
                      <p style={{ color: '#6B7A99', fontSize: 11, margin: 0 }}>{isDone ? 'Complété ✓' : isActive ? 'En cours...' : 'À venir'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommended */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20 }}>
            <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, margin: '0 0 16px' }}>Recommandés pour vous</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {RECOMMENDED.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 8, background: item.imgBg, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 12, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</p>
                    <p style={{ color: '#6B7A99', fontSize: 11, margin: 0 }}>{item.instructor} • {item.duration}</p>
                  </div>
                  <button style={{ background: 'transparent', border: '1px solid #C9922A', color: '#C9922A', borderRadius: 6, padding: '4px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>+</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course, view }: { course: typeof COURSES[0]; view: 'grid' | 'list' }) {
  if (view === 'list') {
    return (
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: 10, background: course.imgBg, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', fontWeight: 700, fontSize: 11 }}>{course.imgLabel}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ background: course.badgeBg, color: course.badgeColor, fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>{course.badge}</span>
            <span style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14 }}>{course.title}</span>
          </div>
          <p style={{ color: '#6B7A99', fontSize: 12, margin: '0 0 8px' }}>{course.instructor} • {course.modules} • {course.time}</p>
          <div style={{ height: 6, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden', maxWidth: 200 }}>
            <div style={{ width: `${course.progress}%`, height: '100%', background: course.progress === 100 ? '#C9922A' : 'linear-gradient(90deg,#1A2B6B,#C9922A)', borderRadius: 99 }} />
          </div>
        </div>
        <button style={{ ...course.btnStyle, border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 700, fontSize: 13, cursor: 'pointer', flexShrink: 0 }}>{course.btnLabel}</button>
      </div>
    );
  }
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 120, background: course.imgBg, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 700, fontSize: 14 }}>{course.imgLabel}</span>
        <span style={{ position: 'absolute', top: 10, left: 10, background: course.badgeBg, color: course.badgeColor, fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>{course.badge}</span>
      </div>
      <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, marginBottom: 4, lineHeight: 1.4 }}>{course.title}</h4>
        <p style={{ color: '#6B7A99', fontSize: 12, marginBottom: 8 }}>{course.instructor}</p>
        <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
          {course.tags.map(tag => <span key={tag} style={{ background: 'rgba(26,43,107,0.08)', color: '#1A2B6B', fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 99 }}>{tag}</span>)}
        </div>
        <div style={{ marginBottom: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6B7A99', marginBottom: 4 }}>
            <span>{course.modules}</span><span>{course.progress}%</span>
          </div>
          <div style={{ height: 6, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${course.progress}%`, height: '100%', background: course.progress === 100 ? '#C9922A' : 'linear-gradient(90deg,#1A2B6B,#C9922A)', borderRadius: 99 }} />
          </div>
        </div>
        <p style={{ color: '#6B7A99', fontSize: 11, marginBottom: 14 }}>{course.nextLesson}</p>
        <button style={{ ...course.btnStyle, border: 'none', borderRadius: 8, padding: '9px', fontWeight: 700, fontSize: 13, cursor: 'pointer', width: '100%', marginTop: 'auto' }}>{course.btnLabel}</button>
      </div>
    </div>
  );
}
