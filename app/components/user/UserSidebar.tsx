'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/dashboard',   icon: '🏠', label: 'Dashboard' },
  { href: '/profile',     icon: '👤', label: 'Mon profil' },
  { href: '/my-courses',  icon: '🎓', label: 'Mes cours' },
  { href: '/contests',    icon: '🏆', label: 'Concours' },
  { href: '/forum',       icon: '💬', label: 'Communauté' },
  { href: '/certificate', icon: '📜', label: 'Certificats' },
]

const accountItems = [
  { href: '/notifications', icon: '🔔', label: 'Notifications', badge: '3',   badgeRed: false },
  { href: '/messages',      icon: '✉️', label: 'Messages',       badge: '2',   badgeRed: true  },
  { href: '/settings',      icon: '⚙️', label: 'Paramètres',     badge: null,  badgeRed: false },
  { href: '/payment',       icon: '💳', label: 'Facturation',    badge: null,  badgeRed: false },
]

export default function UserSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[220px] shrink-0 bg-white border-r border-[#E8ECF4] py-6">
      {/* Profile */}
      <div className="px-5 pb-5 border-b border-[#E8ECF4] mb-4 text-center">
        <div
          className="w-[60px] h-[60px] rounded-full flex items-center justify-center text-[20px] font-extrabold text-white mx-auto mb-2.5"
          style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}
        >
          JD
        </div>
        <p className="text-[14px] font-bold text-navy">Jean Dupont</p>
        <span className="inline-block text-[10px] font-bold text-gold px-2.5 py-0.5 rounded-[20px] mt-1" style={{ background: 'rgba(201,146,42,0.1)' }}>
          🚀 TOLA Pro
        </span>

        {/* Global progress */}
        <div className="mt-3">
          <div className="flex justify-between text-[10px] text-muted mb-1.5">
            <span>Parcours global</span>
            <span className="font-bold text-navy">35%</span>
          </div>
          <div className="h-[5px] bg-[#E8ECF4] rounded-full">
            <div
              className="h-full rounded-full"
              style={{ width: '35%', background: 'linear-gradient(90deg,#1A2B6B,#C9922A)' }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 mb-1.5">
        <p className="text-[9px] font-bold text-muted uppercase tracking-[2px] px-2 mb-1.5">
          Navigation
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-2 py-2.5 rounded-[8px] text-[12px] mb-0.5 transition-colors ${
                isActive
                  ? 'bg-[rgba(26,43,107,0.07)] text-navy font-semibold'
                  : 'text-muted hover:bg-tola-gray'
              }`}
            >
              <span className="text-[15px] w-[18px] text-center">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </div>

      {/* Account */}
      <div className="px-3 mt-2">
        <p className="text-[9px] font-bold text-muted uppercase tracking-[2px] px-2 mb-1.5">
          Compte
        </p>
        {accountItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-2 py-2.5 rounded-[8px] text-[12px] mb-0.5 transition-colors ${
                isActive
                  ? 'bg-[rgba(26,43,107,0.07)] text-navy font-semibold'
                  : 'text-muted hover:bg-tola-gray'
              }`}
            >
              <span className="text-[15px] w-[18px] text-center">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span
                  className="text-[9px] font-bold text-white px-1.5 py-0.5 rounded-[10px]"
                  style={{ background: item.badgeRed ? '#C0392B' : '#C9922A' }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </aside>
  )
}
