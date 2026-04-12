'use client'

import Link from 'next/link'
import { useState } from 'react'

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const benefits = [
  { icon: '🎓', text: 'Access world-class oratory & leadership training programs' },
  { icon: '🏆', text: 'Compete in national and international TOLA competitions' },
  { icon: '🌍', text: 'Join a global community of speakers and mentors' },
  { icon: '📜', text: 'Earn internationally recognized certificates' },
  { icon: '💬', text: 'Get personalized coaching from expert mentors' },
]

const roles = [
  { id: 'student', icon: '🎓', name: 'Student',  desc: 'I want to learn & compete' },
  { id: 'trainer', icon: '🧑‍🏫', name: 'Trainer',  desc: 'I want to teach & mentor' },
  { id: 'partner', icon: '🤝', name: 'Partner',  desc: 'Institution or sponsor' },
]

const countries = ['Bénin', "Côte d'Ivoire", 'Sénégal', 'Cameroun', 'France', 'Canada']

const steps = ['Profile', 'Account', 'Role', 'Done']

/* ─────────────────────────────────────────
   PASSWORD STRENGTH
───────────────────────────────────────── */
function getStrength(pw: string): number {
  if (!pw) return 0
  let score = 0
  if (pw.length >= 8)           score++
  if (/[A-Z]/.test(pw))         score++
  if (/[0-9]/.test(pw))         score++
  if (/[^A-Za-z0-9]/.test(pw))  score++
  return score
}

const strengthColors = ['#E8ECF4', '#E24B4A', '#E8A83A', '#0E7A50', '#0E7A50']

/* ─────────────────────────────────────────
   LEFT PANEL
───────────────────────────────────────── */
function LeftPanel() {
  return (
    <div className="bg-navy px-9 py-10 flex flex-col justify-between relative overflow-hidden">
      {/* Geometric decorations */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-[260px] h-[260px] rounded-full"
        style={{ border: '45px solid rgba(201,146,42,0.08)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-[60px] -left-[60px] w-[200px] h-[200px] rounded-full"
        style={{ border: '35px solid rgba(255,255,255,0.04)' }}
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full"
        style={{ border: '1px solid rgba(255,255,255,0.03)' }}
      />

      {/* Logo */}
      <div className="relative z-10">
        <div className="text-[20px] font-bold text-white tracking-[3px]">TOLA</div>
        <div className="text-[9px] text-gold-light tracking-[2px] uppercase">
          The Oratory &amp; Leadership Academy
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <span
          className="inline-block text-[9px] font-semibold tracking-[2px] uppercase px-3 py-1 rounded-[20px] mb-4 text-gold-light"
          style={{ border: '1px solid rgba(201,146,42,0.4)' }}
        >
          Join the movement
        </span>
        <h2 className="text-[24px] font-extrabold text-white leading-[1.25] mb-3">
          Start Your
          <br />
          <span className="text-gold-light">Leadership</span>
          <br />
          Journey Today
        </h2>
        <p className="text-[12px] leading-[1.7] mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Join 10,000+ young leaders from 50+ countries who are developing their voice, competing
          internationally, and building a global network.
        </p>

        <div className="flex flex-col gap-3">
          {benefits.map((b) => (
            <div key={b.text} className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-[6px] flex items-center justify-center text-[12px] shrink-0"
                style={{
                  background: 'rgba(201,146,42,0.15)',
                  border: '1px solid rgba(201,146,42,0.25)',
                }}
              >
                {b.icon}
              </div>
              <span className="text-[11px] leading-[1.4]" style={{ color: 'rgba(255,255,255,0.75)' }}>
                {b.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mini testimonial */}
      <div
        className="relative z-10 rounded-[10px] p-3.5"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <p className="text-[11px] leading-[1.6] italic mb-2.5" style={{ color: 'rgba(255,255,255,0.7)' }}>
          "TOLA changed my life. I went from shy student to international competition winner in one
          year."
        </p>
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
            style={{ background: 'linear-gradient(135deg,#2D4A9C,#C9922A)' }}
          >
            AK
          </div>
          <div>
            <p className="text-[11px] font-semibold text-white">Amara Koné</p>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Grand Prix Winner · Abidjan
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   STEP INDICATOR
───────────────────────────────────────── */
function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center mb-6">
      {steps.map((label, i) => {
        const isDone    = i < currentStep
        const isActive  = i === currentStep
        const isPending = i > currentStep
        return (
          <div key={label} className="flex items-center" style={{ flex: i < steps.length - 1 ? 1 : 'none' }}>
            <div className="flex items-center gap-1.5">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                style={{
                  background: isDone ? '#C9922A' : isActive ? '#1A2B6B' : '#E8ECF4',
                  color: isPending ? '#6B7A99' : '#fff',
                }}
              >
                {isDone ? '✓' : i + 1}
              </div>
              <span
                className="text-[10px] font-medium"
                style={{ color: isPending ? '#6B7A99' : '#1A2B6B' }}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className="flex-1 h-px mx-1"
                style={{ background: isDone ? '#C9922A' : '#E8ECF4' }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ─────────────────────────────────────────
   RIGHT PANEL
───────────────────────────────────────── */
function RightPanel() {
  const [showPw, setShowPw]         = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [password, setPassword]     = useState('')
  const [selectedRole, setSelectedRole] = useState('student')
  const [termsChecked, setTerms]    = useState(true)
  const [newsletter, setNewsletter] = useState(false)

  const strength = getStrength(password)

  return (
    <div className="bg-white px-9 py-10 flex flex-col justify-center overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[22px] font-extrabold text-navy mb-1.5">Create your account</h1>
        <p className="text-[12px] text-muted">
          Already have an account?{' '}
          <Link href="/auth" className="text-gold font-semibold hover:underline">
            Sign in here
          </Link>
        </p>
      </div>

      {/* Social sign-up */}
      <div className="flex gap-2 mb-5">
        {[
          { bg: '#DB4437', label: 'G', name: 'Google' },
          { bg: '#1877F2', label: 'f', name: 'Facebook' },
          { bg: '#0A66C2', label: 'in', name: 'LinkedIn' },
        ].map((s) => (
          <button
            key={s.name}
            className="flex-1 py-2.5 flex items-center justify-center gap-1.5 text-[12px] font-medium text-navy rounded-[8px] hover:bg-tola-gray transition-colors"
            style={{ border: '1px solid #E2E8F0' }}
          >
            <span
              className="w-[18px] h-[18px] rounded-[4px] flex items-center justify-center text-[11px] font-bold text-white"
              style={{ background: s.bg }}
            >
              {s.label}
            </span>
            {s.name}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-[#E8ECF4]" />
        <span className="text-[11px] text-muted">or register with email</span>
        <div className="flex-1 h-px bg-[#E8ECF4]" />
      </div>

      {/* Steps */}
      <StepIndicator currentStep={1} />

      {/* Section title */}
      <span
        className="text-[11px] font-bold text-navy uppercase tracking-[1px] mb-3 pb-2 inline-block"
        style={{ borderBottom: '2px solid #C9922A' }}
      >
        Personal Information
      </span>

      {/* Name row */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {[
          { label: 'First Name', placeholder: 'Jean',   required: true },
          { label: 'Last Name',  placeholder: 'Dupont', required: true },
        ].map((f) => (
          <div key={f.label}>
            <label className="block text-[11px] font-semibold text-navy mb-1">
              {f.label} {f.required && <span className="text-[#E24B4A]">*</span>}
            </label>
            <input
              type="text"
              placeholder={f.placeholder}
              className="w-full px-3 py-2 rounded-[7px] text-[12px] text-navy outline-none focus:border-navy transition-colors"
              style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
            />
          </div>
        ))}
      </div>

      {/* Email / Phone row */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-[11px] font-semibold text-navy mb-1">
            Email <span className="text-[#E24B4A]">*</span>
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-3 py-2 rounded-[7px] text-[12px] text-navy outline-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-navy mb-1">Phone</label>
          <input
            type="tel"
            placeholder="+229 01 23 45 67"
            className="w-full px-3 py-2 rounded-[7px] text-[12px] text-navy outline-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
        </div>
      </div>

      {/* Country / DOB row */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-[11px] font-semibold text-navy mb-1">
            Country <span className="text-[#E24B4A]">*</span>
          </label>
          <select
            className="w-full px-3 py-2 rounded-[7px] text-[12px] text-muted outline-none appearance-none cursor-pointer"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          >
            <option value="">Select your country</option>
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-navy mb-1">Date of Birth</label>
          <input
            type="date"
            className="w-full px-3 py-2 rounded-[7px] text-[12px] text-muted outline-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
        </div>
      </div>

      {/* Password */}
      <div className="mb-3">
        <label className="block text-[11px] font-semibold text-navy mb-1">
          Password <span className="text-[#E24B4A]">*</span>
        </label>
        <div className="relative">
          <input
            type={showPw ? 'text' : 'password'}
            placeholder="Min. 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 pr-12 rounded-[7px] text-[12px] text-navy outline-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-muted hover:text-navy transition-colors"
          >
            {showPw ? 'Hide' : 'Show'}
          </button>
        </div>
        {/* Strength bar */}
        <div className="flex gap-1 mt-1.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-[3px] rounded-[2px] transition-colors"
              style={{ background: i < strength ? strengthColors[strength] : '#E8ECF4' }}
            />
          ))}
        </div>
      </div>

      {/* Confirm password */}
      <div className="mb-3">
        <label className="block text-[11px] font-semibold text-navy mb-1">
          Confirm Password <span className="text-[#E24B4A]">*</span>
        </label>
        <div className="relative">
          <input
            type={showConfirm ? 'text' : 'password'}
            placeholder="Repeat your password"
            className="w-full px-3 py-2 pr-12 rounded-[7px] text-[12px] text-navy outline-none focus:border-navy transition-colors"
            style={{ border: '1px solid #E2E8F0', background: '#FAFBFD' }}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-muted hover:text-navy transition-colors"
          >
            {showConfirm ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {/* Role selector */}
      <div className="mb-3">
        <label className="block text-[11px] font-semibold text-navy mb-1.5">
          I am joining TOLA as <span className="text-[#E24B4A]">*</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {roles.map((r) => {
            const isSelected = selectedRole === r.id
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRole(r.id)}
                className="rounded-[8px] p-2.5 text-center transition-colors"
                style={{
                  border: isSelected
                    ? r.id === 'trainer'
                      ? '1.5px solid #C9922A'
                      : '1.5px solid #1A2B6B'
                    : '1.5px solid #E2E8F0',
                  background: isSelected
                    ? r.id === 'trainer'
                      ? 'rgba(201,146,42,0.05)'
                      : 'rgba(26,43,107,0.04)'
                    : '#fff',
                }}
              >
                <div className="text-[18px] mb-1">{r.icon}</div>
                <div className="text-[10px] font-semibold text-navy">{r.name}</div>
                <div className="text-[9px] text-muted mt-0.5">{r.desc}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Checkboxes */}
      <div className="flex items-start gap-2 mb-2.5">
        <button
          type="button"
          onClick={() => setTerms(!termsChecked)}
          className="w-3.5 h-3.5 rounded-[3px] flex items-center justify-center shrink-0 mt-0.5 transition-colors text-[9px] font-bold"
          style={{
            border: termsChecked ? 'none' : '1.5px solid #E2E8F0',
            background: termsChecked ? '#1A2B6B' : '#fff',
            color: '#fff',
          }}
        >
          {termsChecked ? '✓' : ''}
        </button>
        <span className="text-[11px] text-muted leading-[1.5]">
          I agree to the{' '}
          <Link href="#" className="text-navy font-semibold hover:underline">Terms of Service</Link>
          {' '}and{' '}
          <Link href="#" className="text-navy font-semibold hover:underline">Privacy Policy</Link>
          {' '}<span className="text-[#E24B4A]">*</span>
        </span>
      </div>
      <div className="flex items-start gap-2 mb-3">
        <button
          type="button"
          onClick={() => setNewsletter(!newsletter)}
          className="w-3.5 h-3.5 rounded-[3px] flex items-center justify-center shrink-0 mt-0.5 transition-colors text-[9px] font-bold"
          style={{
            border: newsletter ? 'none' : '1.5px solid #E2E8F0',
            background: newsletter ? '#1A2B6B' : '#fff',
            color: '#fff',
          }}
        >
          {newsletter ? '✓' : ''}
        </button>
        <span className="text-[11px] text-muted leading-[1.5]">
          I agree to receive news, updates and offers from TOLA by email
        </span>
      </div>

      {/* Submit */}
      <button
        className="w-full py-3.5 bg-gold text-white text-[14px] font-bold rounded-[8px] hover:bg-gold-light transition-colors mb-3"
      >
        Create My Account →
      </button>

      <p className="text-center text-[12px] text-muted">
        Already a member?{' '}
        <Link href="/auth" className="text-navy font-semibold hover:underline">Sign in</Link>
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function AuthPage() {
  return (
    <div className="grid min-h-screen" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <LeftPanel />
      <RightPanel />
    </div>
  )
}
