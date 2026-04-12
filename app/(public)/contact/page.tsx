'use client'

import Link from 'next/link'
import { useState } from 'react'

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const contactInfo = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9922A" strokeWidth="2" strokeLinecap="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.07 11.5 19.79 19.79 0 011 2.18 2 2 0 012.96 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
      </svg>
    ),
    title: 'Phone',
    value: '+229 01 23 45 67',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9922A" strokeWidth="2" strokeLinecap="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    title: 'Email',
    value: 'contact@tola-international.org',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9922A" strokeWidth="2" strokeLinecap="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Headquarters',
    value: "Cotonou, Bénin — Afrique de l'Ouest",
  },
]

const socials = ['ig', 'fb', 'yt', 'li', 'tw']

const subjects = [
  'General Inquiry',
  'Partnership Proposal',
  'Training Program',
  'Competition Registration',
  'Technical Support',
]

const faqs = [
  {
    q: 'How do I register for a competition?',
    a: 'Go to the Competitions section, select the event and click "Register". You\'ll need a TOLA account.',
  },
  {
    q: 'Are the training programs free?',
    a: 'We offer both free and premium programs. Free trial available with no credit card required.',
  },
  {
    q: 'Can I become a TOLA partner?',
    a: 'Yes! Use the contact form above and select "Partnership Proposal" as the subject.',
  },
  {
    q: 'Is TOLA available in my country?',
    a: 'TOLA is present in 50+ countries. Our online platform is accessible worldwide.',
  },
]

/* ─────────────────────────────────────────
   HERO BANNER
───────────────────────────────────────── */
function HeroBanner() {
  return (
    <section className="bg-navy px-8 py-12 text-center">
      <span
        className="inline-block text-[10px] font-semibold tracking-[2px] uppercase px-3.5 py-1 rounded-[20px] mb-4 text-gold-light"
        style={{ border: '1px solid rgba(201,146,42,0.5)' }}
      >
        Get In Touch
      </span>
      <h1 className="text-[28px] font-extrabold text-white mb-2.5">Contact TOLA</h1>
      <p className="text-[13px] max-w-[420px] mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
        Have a question, a partnership proposal, or just want to learn more? We're here for you.
      </p>
    </section>
  )
}

/* ─────────────────────────────────────────
   CONTACT GRID
───────────────────────────────────────── */
function ContactGrid() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', subject: subjects[0], message: '',
  })

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 1.4fr' }}>

      {/* ── Info side ── */}
      <div className="bg-navy-dark px-8 py-10">
        <h2 className="text-[18px] font-bold text-white mb-2">Let's Connect</h2>
        <p className="text-[12px] leading-[1.7] mb-7" style={{ color: 'rgba(255,255,255,0.55)' }}>
          Our team is available Monday to Friday, 9am – 6pm (GMT+1). We respond within 48 hours.
        </p>

        {contactInfo.map((item) => (
          <div key={item.title} className="flex gap-3.5 items-start mb-[22px]">
            <div
              className="w-[38px] h-[38px] rounded-[8px] flex items-center justify-center shrink-0"
              style={{
                background: 'rgba(201,146,42,0.15)',
                border: '1px solid rgba(201,146,42,0.3)',
              }}
            >
              {item.icon}
            </div>
            <div>
              <p className="text-[12px] font-semibold text-white mb-0.5">{item.title}</p>
              <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>{item.value}</p>
            </div>
          </div>
        ))}

        <div className="my-6" style={{ height: '0.5px', background: 'rgba(255,255,255,0.08)' }} />

        <p className="text-[11px] font-semibold uppercase tracking-[1.5px] mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Follow Us
        </p>
        <div className="flex gap-2">
          {socials.map((s) => (
            <Link
              key={s}
              href="#"
              className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[11px] font-semibold transition-colors hover:bg-white/15"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              {s}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Form side ── */}
      <div className="bg-white px-8 py-10">
        <h2 className="text-[18px] font-bold text-navy mb-1.5">Send Us a Message</h2>
        <p className="text-[12px] text-muted mb-6">
          Fill out the form and our team will get back to you within 48 hours.
        </p>

        {/* First / Last */}
        <div className="grid grid-cols-2 gap-3.5 mb-3.5">
          {[
            { id: 'firstName', label: 'First Name', placeholder: 'Jean' },
            { id: 'lastName',  label: 'Last Name',  placeholder: 'Dupont' },
          ].map((field) => (
            <div key={field.id}>
              <label className="block text-[11px] font-semibold text-navy mb-1.5">
                {field.label}
              </label>
              <input
                type="text"
                placeholder={field.placeholder}
                value={form[field.id as 'firstName' | 'lastName']}
                onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-[7px] text-[12px] text-navy outline-none transition-colors focus:border-navy"
                style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
              />
            </div>
          ))}
        </div>

        {/* Email */}
        <div className="mb-3.5">
          <label className="block text-[11px] font-semibold text-navy mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2.5 rounded-[7px] text-[12px] text-navy outline-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
        </div>

        {/* Subject */}
        <div className="mb-3.5">
          <label className="block text-[11px] font-semibold text-navy mb-1.5">Subject</label>
          <select
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full px-3 py-2.5 rounded-[7px] text-[12px] text-muted outline-none appearance-none cursor-pointer"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          >
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="mb-3.5">
          <label className="block text-[11px] font-semibold text-navy mb-1.5">Message</label>
          <textarea
            placeholder="Tell us how we can help you..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            className="w-full px-3 py-2.5 rounded-[7px] text-[12px] text-navy outline-none resize-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
        </div>

        <button className="w-full py-3 bg-gold text-white text-[14px] font-bold rounded-[7px] hover:bg-gold-light transition-colors mt-1.5">
          Send Message →
        </button>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   MAP PLACEHOLDER
───────────────────────────────────────── */
function MapPlaceholder() {
  return (
    <div
      className="h-[200px] flex flex-col items-center justify-center gap-1.5"
      style={{ background: 'linear-gradient(135deg,#e8ecf4 0%,#d0d8ec 100%)' }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9AA5BE" strokeWidth="1.5" strokeLinecap="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
      <p className="text-[12px] font-medium text-muted">Interactive Map — TOLA Headquarters</p>
      <p className="text-[10px] text-[#9AA5BE]">Cotonou, Bénin</p>
    </div>
  )
}

/* ─────────────────────────────────────────
   FAQ
───────────────────────────────────────── */
function FAQ() {
  return (
    <section className="bg-white px-8 py-10">
      <h2 className="text-[20px] font-extrabold text-navy text-center mb-5">
        Frequently Asked Questions
      </h2>
      <div className="grid grid-cols-2 gap-3.5">
        {faqs.map((item) => (
          <div
            key={item.q}
            className="bg-tola-gray rounded-[10px] p-4"
            style={{ borderLeft: '3px solid #C9922A' }}
          >
            <p className="text-[12px] font-bold text-navy mb-1.5">{item.q}</p>
            <p className="text-[11px] text-muted leading-[1.6]">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function ContactPage() {
  return (
    <>
      <HeroBanner />
      <ContactGrid />
      <MapPlaceholder />
      <FAQ />
    </>
  )
}
