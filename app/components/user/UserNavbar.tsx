'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/',          label: 'Accueil' },
  { href: '/dashboard', label: 'Mon espace' },
  { href: '/my-courses', label: 'Cours' },
  { href: '/contests',   label: 'Concours' },
  { href: '/forum',      label: 'Communauté' },
]

export default function UserNavbar() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-[#E8ECF4] px-8 py-3.5 flex items-center gap-4">
      {/* Logo */}
      <Link href="/" className="text-[18px] font-bold text-navy tracking-[3px] shrink-0">
        TOLA
      </Link>

      {/* Nav links */}
      <nav className="flex-1 flex justify-center gap-6">
        {navLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[13px] transition-colors pb-0.5 ${
                isActive
                  ? 'text-navy font-semibold border-b-2 border-gold'
                  : 'text-muted hover:text-navy'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* Right — notif + user pill */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Notification bell */}
        <Link
          href="/notifications"
          className="relative w-[34px] h-[34px] rounded-[8px] bg-tola-gray border border-[#E8ECF4] flex items-center justify-center text-[16px] hover:bg-[#E8ECF4] transition-colors"
        >
          🔔
          <span className="absolute top-1.5 right-1.5 w-[7px] h-[7px] rounded-full bg-gold border-[1.5px] border-white" />
        </Link>

        {/* User pill */}
        <Link
          href="/profile"
          className="flex items-center gap-2 px-3 py-1.5 bg-tola-gray border border-[#E8ECF4] rounded-[20px] hover:bg-[#E8ECF4] transition-colors"
        >
          <div
            className="w-[26px] h-[26px] rounded-full flex items-center justify-center text-[10px] font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#1A2B6B,#C9922A)' }}
          >
            JD
          </div>
          <span className="text-[12px] font-semibold text-navy">Jean D.</span>
        </Link>
      </div>
    </header>
  )
}
