'use client'

import Link from 'next/link'
import { useState } from 'react'

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const categories = [
  'All', 'News', 'Leadership', 'Public Speaking',
  'Competitions', 'Success Stories', 'Tips & Guides', 'Community',
]

const articles = [
  {
    id: 1,
    category: 'Leadership',
    title: '5 Habits That Separate Great Leaders from Good Ones',
    excerpt: 'Discover the daily practices that world-class leaders use to stay sharp, inspire others and keep growing.',
    author: 'Dr. Moussa Diallo',
    date: 'May 8, 2025',
    read: '4 min read',
    thumbBg: 'linear-gradient(135deg,#1A2B6B,#2D4A9C)',
  },
  {
    id: 2,
    category: 'Public Speaking',
    title: 'How to Overcome Stage Fright in 3 Practical Steps',
    excerpt: "Stage fright affects even the most experienced speakers. Here's how top orators manage nerves before taking the stage.",
    author: 'Sarah Mensah',
    date: 'May 5, 2025',
    read: '5 min read',
    thumbBg: 'linear-gradient(135deg,#C9922A,#E8A83A)',
  },
  {
    id: 3,
    category: 'Competitions',
    title: 'Grand Prix TOLA 2025: What to Expect This Year',
    excerpt: 'A full breakdown of the rules, phases, prizes and how to prepare for the most prestigious oratory competition in Africa.',
    author: 'TOLA Team',
    date: 'May 2, 2025',
    read: '7 min read',
    thumbBg: 'linear-gradient(135deg,#101E4A,#1A2B6B)',
  },
  {
    id: 4,
    category: 'Tips & Guides',
    title: 'The Ultimate Guide to Structuring a Winning Speech',
    excerpt: 'Learn the proven frameworks used by championship-level orators to craft speeches that captivate and persuade any audience.',
    author: 'Prof. Jean-Baptiste Koffi',
    date: 'Apr 28, 2025',
    read: '8 min read',
    thumbBg: 'linear-gradient(135deg,#2D4A9C,#C9922A)',
  },
  {
    id: 5,
    category: 'Community',
    title: 'TOLA Alumni Network Reaches 5,000 Members Worldwide',
    excerpt: 'A milestone for our global community — hear from alumni across 45 countries on what TOLA has meant for their personal and professional growth.',
    author: 'TOLA Team',
    date: 'Apr 22, 2025',
    read: '3 min read',
    thumbBg: 'linear-gradient(135deg,#1A2B6B,#C9922A)',
  },
]

const popular = [
  { num: '01', title: '5 Habits That Separate Great Leaders', date: 'May 8 · 4 min read' },
  { num: '02', title: 'How to Overcome Stage Fright',         date: 'May 5 · 5 min read' },
  { num: '03', title: 'Grand Prix TOLA 2025: What to Expect', date: 'May 2 · 7 min read' },
  { num: '04', title: 'Ultimate Guide to Structuring a Speech', date: 'Apr 28 · 8 min read' },
]

const tags = [
  'Leadership', 'Public Speaking', 'Competition', 'Youth', 'Africa',
  'Storytelling', 'Confidence', 'Training', 'Alumni', 'Tips',
  'Certification', 'Mentoring',
]

const socials = [
  { label: 'ig', name: 'Instagram', count: '12.4k', color: '#E1306C' },
  { label: 'li', name: 'LinkedIn',  count: '8.2k',  color: '#0A66C2' },
  { label: 'yt', name: 'YouTube',   count: '5.8k',  color: '#FF0000' },
]

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="relative overflow-hidden px-8 py-[52px] text-center bg-navy"
    >
      {/* Geometric rings */}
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
          News &amp; Insights
        </span>
        <h1 className="text-[30px] font-extrabold text-white mb-2.5">
          TOLA <span className="text-gold-light">Blog</span>
        </h1>
        <p className="text-[13px] max-w-[440px] mx-auto mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
          Articles, tips, success stories and news from the world of oratory and leadership.
        </p>

        {/* Search */}
        <div className="flex max-w-[420px] mx-auto">
          <input
            type="text"
            placeholder="Search articles, topics, authors..."
            className="flex-1 px-4 py-2.5 rounded-l-[7px] text-[13px] text-navy outline-none"
            style={{ background: 'rgba(255,255,255,0.95)' }}
          />
          <button className="px-5 py-2.5 bg-gold text-white text-[13px] font-bold rounded-r-[7px] hover:bg-gold-light transition-colors">
            Search
          </button>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CATEGORIES BAR
───────────────────────────────────────── */
function CategoriesBar({
  active,
  onChange,
}: {
  active: string
  onChange: (c: string) => void
}) {
  return (
    <div
      className="flex gap-2 flex-wrap items-center px-8 py-5 bg-white"
      style={{ borderBottom: '1px solid #E8ECF4' }}
    >
      <span className="text-[11px] font-semibold text-muted mr-1">Filter:</span>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-3.5 py-1.5 rounded-[20px] text-[11px] font-medium transition-colors border ${
            active === cat
              ? cat === 'News'
                ? 'bg-gold border-gold text-white'
                : 'bg-navy border-navy text-white'
              : 'bg-white border-[#E2E8F0] text-muted hover:border-navy hover:text-navy'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   FEATURED ARTICLE
───────────────────────────────────────── */
function FeaturedArticle() {
  return (
    <div className="bg-navy rounded-[12px] overflow-hidden mb-7">
      {/* Cover */}
      <div
        className="h-[180px] flex items-center justify-center relative"
        style={{ background: 'linear-gradient(135deg,#2D4A9C,#1A2B6B)' }}
      >
        <span
          className="absolute top-3.5 left-3.5 bg-gold text-white text-[9px] font-bold px-2.5 py-0.5 rounded-[20px] uppercase tracking-[1px]"
        >
          Featured
        </span>
        <span className="text-[10px] uppercase tracking-[1px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
          Article Cover Image
        </span>
      </div>

      {/* Body */}
      <div className="px-6 py-5">
        <p className="text-[9px] font-semibold text-gold-light uppercase tracking-[2px] mb-1.5">
          Success Story
        </p>
        <h2 className="text-[17px] font-extrabold text-white leading-[1.3] mb-2">
          How Amara Koné Won the Grand Prix TOLA and Transformed Her Career
        </h2>
        <p className="text-[12px] leading-[1.7] mb-3.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
          From a shy student in Abidjan to a confident international speaker — Amara shares the
          journey that changed everything for her and what TOLA meant along the way.
        </p>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-gold-light"
              style={{
                background: 'rgba(201,146,42,0.2)',
                border: '1px solid rgba(201,146,42,0.4)',
              }}
            >
              AK
            </div>
            <div>
              <p className="text-[11px] font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Amara Koné
              </p>
              <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.4)' }}>
                May 10, 2025 · 6 min read
              </p>
            </div>
          </div>
          <Link
            href="#"
            className="px-4 py-1.5 bg-gold text-white text-[11px] font-semibold rounded-[5px] hover:bg-gold-light transition-colors"
          >
            Read Article →
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   ARTICLE CARD
───────────────────────────────────────── */
function ArticleCard({ article }: { article: typeof articles[0] }) {
  return (
    <div
      className="flex gap-3.5 p-4 rounded-[10px] bg-white items-start hover:border-[#C8D0E0] transition-colors"
      style={{ border: '0.5px solid #E8ECF4' }}
    >
      {/* Thumbnail */}
      <div
        className="w-[90px] h-[70px] rounded-[8px] shrink-0 flex items-center justify-center text-[9px] uppercase text-white/40"
        style={{ background: article.thumbBg }}
      >
        Image
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-[9px] font-semibold text-gold uppercase tracking-[1.5px] mb-1">
          {article.category}
        </p>
        <h3 className="text-[13px] font-bold text-navy leading-[1.35] mb-1.5">
          {article.title}
        </h3>
        <p className="text-[11px] text-muted leading-[1.6] mb-2">{article.excerpt}</p>
        <div className="flex gap-3 items-center">
          <span className="text-[10px] text-[#9AA5BE]">👤 {article.author}</span>
          <span className="text-[10px] text-[#9AA5BE]">📅 {article.date}</span>
          <span className="text-[10px] text-[#9AA5BE]">⏱ {article.read}</span>
        </div>
      </div>

      {/* Link */}
      <Link
        href="#"
        className="text-[11px] font-semibold text-navy hover:text-gold transition-colors shrink-0"
      >
        Read →
      </Link>
    </div>
  )
}

/* ─────────────────────────────────────────
   PAGINATION
───────────────────────────────────────── */
function Pagination() {
  const pages = ['‹', '1', '2', '3', '...', '8', '›']
  return (
    <div
      className="flex gap-1.5 justify-center mt-6 pt-5"
      style={{ borderTop: '0.5px solid #E8ECF4' }}
    >
      {pages.map((p, i) => (
        <button
          key={i}
          className={`w-8 h-8 rounded-[6px] flex items-center justify-center text-[12px] font-medium transition-colors ${
            p === '1'
              ? 'bg-navy text-white border-navy'
              : 'bg-white text-muted hover:border-navy hover:text-navy'
          }`}
          style={{ border: p === '1' ? '0.5px solid #1A2B6B' : '0.5px solid #E2E8F0' }}
        >
          {p}
        </button>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────── */
function Sidebar() {
  return (
    <aside
      className="flex flex-col gap-6 px-6 py-8 bg-tola-gray"
      style={{ borderLeft: '0.5px solid #E8ECF4' }}
    >
      {/* Popular */}
      <div
        className="bg-white rounded-[10px] p-[18px]"
        style={{ border: '0.5px solid #E2E8F0' }}
      >
        <h3
          className="text-[12px] font-bold text-navy mb-3.5 pb-2.5 inline-block"
          style={{ borderBottom: '2px solid #C9922A' }}
        >
          Most Popular
        </h3>
        <div className="flex flex-col">
          {popular.map((item, i) => (
            <div
              key={item.num}
              className="flex gap-2.5 items-start pb-3 mb-3"
              style={{ borderBottom: i < popular.length - 1 ? '0.5px solid #F0F0F0' : 'none' }}
            >
              <span className="text-[16px] font-extrabold text-[#E2E8F0] min-w-[20px] leading-none">
                {item.num}
              </span>
              <div>
                <p className="text-[11px] font-semibold text-navy leading-[1.4] mb-0.5 cursor-pointer hover:text-gold transition-colors">
                  {item.title}
                </p>
                <p className="text-[10px] text-muted">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div
        className="bg-white rounded-[10px] p-[18px]"
        style={{ border: '0.5px solid #E2E8F0' }}
      >
        <h3
          className="text-[12px] font-bold text-navy mb-3.5 pb-2.5 inline-block"
          style={{ borderBottom: '2px solid #C9922A' }}
        >
          Newsletter
        </h3>
        <p className="text-[11px] text-muted leading-[1.6] mb-3">
          Get the latest articles and news delivered to your inbox every week.
        </p>
        <input
          type="email"
          placeholder="your@email.com"
          className="w-full px-3 py-2 rounded-[6px] text-[11px] text-navy outline-none mb-2"
          style={{
            border: '1px solid #E2E8F0',
            background: '#F4F6FB',
          }}
        />
        <button className="w-full py-2.5 bg-gold text-white text-[12px] font-bold rounded-[6px] hover:bg-gold-light transition-colors">
          Subscribe Free
        </button>
      </div>

      {/* Tags */}
      <div
        className="bg-white rounded-[10px] p-[18px]"
        style={{ border: '0.5px solid #E2E8F0' }}
      >
        <h3
          className="text-[12px] font-bold text-navy mb-3.5 pb-2.5 inline-block"
          style={{ borderBottom: '2px solid #C9922A' }}
        >
          Topics
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-[5px] text-[10px] font-medium text-muted cursor-pointer hover:bg-navy hover:text-white transition-colors"
              style={{
                background: '#F4F6FB',
                border: '0.5px solid #E2E8F0',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Follow */}
      <div
        className="bg-white rounded-[10px] p-[18px]"
        style={{ border: '0.5px solid #E2E8F0' }}
      >
        <h3
          className="text-[12px] font-bold text-navy mb-3.5 pb-2.5 inline-block"
          style={{ borderBottom: '2px solid #C9922A' }}
        >
          Follow TOLA
        </h3>
        <div className="flex flex-col gap-2">
          {socials.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-between px-2.5 py-2 rounded-[7px]"
              style={{ background: '#F4F6FB' }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-[5px] flex items-center justify-center text-[10px] font-semibold text-white"
                  style={{ background: s.color }}
                >
                  {s.label}
                </div>
                <span className="text-[11px] font-medium text-navy">{s.name}</span>
              </div>
              <span className="text-[10px] text-muted">{s.count}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  return (
    <>
      <Hero />
      <CategoriesBar active={activeCategory} onChange={setActiveCategory} />

      {/* Main 2-col layout */}
      <div className="grid" style={{ gridTemplateColumns: '1fr 300px' }}>
        {/* Articles column */}
        <div className="p-8">
          <FeaturedArticle />
          <div className="flex flex-col gap-3.5">
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
          <Pagination />
        </div>

        {/* Sidebar */}
        <Sidebar />
      </div>
    </>
  )
}
