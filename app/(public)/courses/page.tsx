'use client';
import { useState } from 'react';
import Link from 'next/link';

const CATEGORIES = ['Tous', 'Communication', 'Leadership', 'Éloquence', 'Rhétorique', 'Storytelling', 'Négociation', 'Management'];

const COURSES = [
  { id: 1, title: "L'Art de la Rhétorique Moderne", instructor: 'Prof. Marie Dubois', level: 'Avancé', duration: '12h', modules: 14, price: '89€', rating: 4.9, reviews: 234, badge: 'Bestseller', badgeBg: '#C9922A', category: 'Rhétorique', imgBg: 'linear-gradient(135deg,#1A2B6B 0%,#C9922A 100%)' },
  { id: 2, title: 'Leadership & Influence', instructor: 'Dr. Jean Moreau', level: 'Intermédiaire', duration: '8h', modules: 10, price: '79€', rating: 4.8, reviews: 189, badge: 'Nouveau', badgeBg: '#1A2B6B', category: 'Leadership', imgBg: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 100%)' },
  { id: 3, title: 'Storytelling Persuasif', instructor: 'Sarah Martin', level: 'Débutant', duration: '6h', modules: 8, price: '69€', rating: 4.7, reviews: 156, badge: null, badgeBg: '', category: 'Storytelling', imgBg: 'linear-gradient(135deg,#C9922A 0%,#E8A83A 100%)' },
  { id: 4, title: 'Prise de Parole en Public', instructor: 'Anne Dupont', level: 'Tous niveaux', duration: '10h', modules: 12, price: '85€', rating: 4.9, reviews: 312, badge: 'Top noté', badgeBg: '#C9922A', category: 'Communication', imgBg: 'linear-gradient(135deg,#1A2B6B 0%,#6B7A99 100%)' },
  { id: 5, title: 'Négociation Avancée', instructor: 'Marc Bernard', level: 'Avancé', duration: '9h', modules: 11, price: '99€', rating: 4.8, reviews: 143, badge: null, badgeBg: '', category: 'Négociation', imgBg: 'linear-gradient(135deg,#0D0D14 0%,#C9922A 100%)' },
  { id: 6, title: 'Intelligence Émotionnelle', instructor: 'Dr. Claire Morel', level: 'Intermédiaire', duration: '7h', modules: 9, price: '75€', rating: 4.6, reviews: 98, badge: null, badgeBg: '', category: 'Management', imgBg: 'linear-gradient(135deg,#C9922A 0%,#1A2B6B 100%)' },
];

const LEVELS = ['Débutant', 'Intermédiaire', 'Avancé', 'Tous niveaux'];
const RATINGS = ['4.5 et plus', '4.0 et plus', '3.5 et plus'];
const DURATIONS = ['Moins de 4h', '4h - 8h', '8h - 12h', 'Plus de 12h'];

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 13, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>{title}</h4>
      {children}
    </div>
  );
}

function CheckRow({ label, checked, onChange, gold }: { label: string; checked: boolean; onChange: () => void; gold?: boolean }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, cursor: 'pointer', fontSize: 13, color: checked ? (gold ? '#C9922A' : '#1A2B6B') : '#6B7A99', fontWeight: checked ? 600 : 400 }}>
      <div style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${checked ? (gold ? '#C9922A' : '#1A2B6B') : '#d1d5db'}`, background: checked ? (gold ? '#C9922A' : '#1A2B6B') : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} onClick={onChange}>
        {checked && <span style={{ color: '#fff', fontSize: 10 }}>✓</span>}
      </div>
      {label}
    </label>
  );
}

function PgBtn({ label, active, onClick }: { label: string | number; active?: boolean; onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{ width: 36, height: 36, borderRadius: 8, border: active ? 'none' : '1px solid #e5e7eb', background: active ? 'linear-gradient(135deg,#1A2B6B,#C9922A)' : '#fff', color: active ? '#fff' : '#6B7A99', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
      {label}
    </button>
  );
}

export default function CoursesPage() {
  const [activeCat, setActiveCat] = useState(0);
  const [activeView, setActiveView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [levels, setLevels] = useState<string[]>([]);
  const [ratings, setRatings] = useState<string[]>([]);
  const [durationRadio, setDurationRadio] = useState('');

  const toggleLevel = (l: string) => setLevels(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]);
  const toggleRating = (r: string) => setRatings(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);

  return (
    <div style={{ minHeight: '100vh', background: '#F4F6FB' }}>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 60%,#C9922A 100%)', padding: '56px 32px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#C9922A', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>Catalogue de formations</p>
          <h1 style={{ color: '#fff', fontSize: 36, fontWeight: 900, marginBottom: 14 }}>Développez vos compétences</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, marginBottom: 32 }}>Des formations d'excellence en communication, éloquence et leadership</p>
          <div style={{ display: 'flex', gap: 12, maxWidth: 560, margin: '0 auto 40px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: '6px 6px 6px 16px' }}>
            <input placeholder="Rechercher une formation..." style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 14 }} />
            <button style={{ background: 'linear-gradient(135deg,#C9922A,#E8A83A)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Rechercher</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
            {[{ v: '50+', l: 'Formations' }, { v: '2000+', l: 'Étudiants' }, { v: '4.8★', l: 'Note moyenne' }].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 24px', textAlign: 'center' }}>
                <div style={{ color: '#C9922A', fontSize: 20, fontWeight: 800 }}>{s.v}</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category pills */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '16px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATEGORIES.map((cat, i) => (
            <button key={i} onClick={() => setActiveCat(i)} style={{ padding: '7px 18px', borderRadius: 99, border: activeCat === i ? 'none' : '1px solid #e5e7eb', background: activeCat === i ? 'linear-gradient(135deg,#1A2B6B,#C9922A)' : '#fff', color: activeCat === i ? '#fff' : '#6B7A99', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main layout */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px', display: 'grid', gridTemplateColumns: '240px 1fr', gap: 28, alignItems: 'start' }}>

        {/* Filter sidebar */}
        <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 20, position: 'sticky', top: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontWeight: 800, color: '#1A2B6B', fontSize: 15, margin: 0 }}>Filtres</h3>
            <button onClick={() => { setLevels([]); setRatings([]); setDurationRadio(''); }} style={{ background: 'transparent', border: 'none', color: '#C9922A', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Réinitialiser</button>
          </div>

          <FilterSection title="Niveau">
            {LEVELS.map(l => <CheckRow key={l} label={l} checked={levels.includes(l)} onChange={() => toggleLevel(l)} />)}
          </FilterSection>

          <FilterSection title="Note minimale">
            {RATINGS.map(r => <CheckRow key={r} label={r} checked={ratings.includes(r)} onChange={() => toggleRating(r)} gold />)}
          </FilterSection>

          <FilterSection title="Durée">
            {DURATIONS.map(d => (
              <label key={d} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, cursor: 'pointer', fontSize: 13, color: durationRadio === d ? '#1A2B6B' : '#6B7A99', fontWeight: durationRadio === d ? 600 : 400 }}>
                <div style={{ width: 16, height: 16, borderRadius: 99, border: `2px solid ${durationRadio === d ? '#1A2B6B' : '#d1d5db'}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} onClick={() => setDurationRadio(d)}>
                  {durationRadio === d && <div style={{ width: 8, height: 8, borderRadius: 99, background: '#1A2B6B' }} />}
                </div>
                {d}
              </label>
            ))}
          </FilterSection>
        </div>

        {/* Courses area */}
        <div>
          {/* Toolbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span style={{ fontSize: 14, color: '#6B7A99' }}><strong style={{ color: '#1A2B6B' }}>6</strong> formations disponibles</span>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <select style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '7px 12px', fontSize: 13, color: '#1A2B6B', background: '#fff', cursor: 'pointer' }}>
                <option>Trier: Populaire</option>
                <option>Trier: Récent</option>
                <option>Trier: Prix croissant</option>
                <option>Trier: Mieux noté</option>
              </select>
              <button onClick={() => setActiveView('grid')} style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: activeView === 'grid' ? '#1A2B6B' : '#fff', color: activeView === 'grid' ? '#fff' : '#6B7A99', cursor: 'pointer' }}>▦</button>
              <button onClick={() => setActiveView('list')} style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: activeView === 'list' ? '#1A2B6B' : '#fff', color: activeView === 'list' ? '#fff' : '#6B7A99', cursor: 'pointer' }}>≡</button>
            </div>
          </div>

          {/* Featured course */}
          <div style={{ background: 'linear-gradient(135deg,#0D0D14 0%,#1A2B6B 100%)', borderRadius: 14, padding: 24, marginBottom: 20, display: 'grid', gridTemplateColumns: '1fr 200px', gap: 24, alignItems: 'center' }}>
            <div>
              <span style={{ background: '#C9922A', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99, marginBottom: 12, display: 'inline-block' }}>⭐ Formation vedette</span>
              <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 800, marginBottom: 8 }}>L'Art de la Rhétorique Moderne</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, marginBottom: 16 }}>Maîtrisez les techniques des grands orateurs. Communication, persuasion et charisme en 14 modules intensifs.</p>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ color: '#C9922A', fontWeight: 800, fontSize: 20 }}>89€</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'line-through' }}>149€</span>
                <Link href="/courses/1" style={{ background: 'linear-gradient(135deg,#C9922A,#E8A83A)', color: '#fff', padding: '9px 20px', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none' }}>Découvrir →</Link>
              </div>
            </div>
            <div style={{ height: 130, background: 'rgba(201,146,42,0.15)', borderRadius: 12, border: '1px solid rgba(201,146,42,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>🎤</div>
          </div>

          {/* Course grid/list */}
          <div style={{ display: activeView === 'grid' ? 'grid' : 'flex', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
            {COURSES.map(course => (
              <Link key={course.id} href={`/courses/${course.id}`} style={{ textDecoration: 'none' }}>
                {activeView === 'grid' ? (
                  <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', overflow: 'hidden', transition: 'box-shadow .2s' }}>
                    <div style={{ height: 130, background: course.imgBg, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {course.badge && <span style={{ position: 'absolute', top: 10, left: 10, background: course.badgeBg, color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>{course.badge}</span>}
                    </div>
                    <div style={{ padding: '14px 16px' }}>
                      <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, marginBottom: 4, lineHeight: 1.4 }}>{course.title}</h4>
                      <p style={{ color: '#6B7A99', fontSize: 12, marginBottom: 8 }}>{course.instructor}</p>
                      <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                        <span style={{ background: 'rgba(26,43,107,0.08)', color: '#1A2B6B', fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 99 }}>{course.level}</span>
                        <span style={{ background: '#F4F6FB', color: '#6B7A99', fontSize: 10, padding: '2px 8px', borderRadius: 99 }}>{course.duration}</span>
                        <span style={{ background: '#F4F6FB', color: '#6B7A99', fontSize: 10, padding: '2px 8px', borderRadius: 99 }}>{course.modules} modules</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: '#C9922A', fontWeight: 800, fontSize: 16 }}>{course.price}</span>
                        <span style={{ color: '#6B7A99', fontSize: 12 }}>⭐ {course.rating} ({course.reviews})</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 72, height: 72, borderRadius: 10, background: course.imgBg, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontWeight: 700, color: '#1A2B6B', fontSize: 14, marginBottom: 3 }}>{course.title}</h4>
                      <p style={{ color: '#6B7A99', fontSize: 12, marginBottom: 6 }}>{course.instructor} • {course.level} • {course.duration}</p>
                      <span style={{ color: '#6B7A99', fontSize: 12 }}>⭐ {course.rating} ({course.reviews} avis)</span>
                    </div>
                    <span style={{ color: '#C9922A', fontWeight: 800, fontSize: 16, flexShrink: 0 }}>{course.price}</span>
                  </div>
                )}
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
            <PgBtn label="←" onClick={() => setPage(p => Math.max(1, p - 1))} />
            {[1, 2, 3].map(n => <PgBtn key={n} label={n} active={page === n} onClick={() => setPage(n)} />)}
            <PgBtn label="→" onClick={() => setPage(p => Math.min(3, p + 1))} />
          </div>
        </div>
      </div>
    </div>
  );
}
