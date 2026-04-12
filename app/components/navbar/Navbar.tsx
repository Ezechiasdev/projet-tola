'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { href: '/courses',  label: 'Programs' },
  { href: '/contests', label: 'Competitions' },
  { href: '/about',    label: 'About' },
  { href: '/courses',  label: 'Resources' },
  { href: '/forum',    label: 'Community' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-[#E8ECF4]">
      <div className="flex items-center gap-4 px-9 py-3.5">
        {/* Logo */}
        <Link
          href="/"
          className="text-[18px] font-bold text-navy tracking-[3px] shrink-0"
        >
          TOLA
        </Link>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex flex-1 justify-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[13px] transition-colors ${
                pathname === link.href
                  ? 'text-navy font-semibold'
                  : 'text-muted hover:text-navy'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Auth buttons — desktop */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            href="/auth"
            className="px-[18px] py-2 text-[13px] font-medium text-navy bg-transparent"
          >
            Sign In
          </Link>
          <Link
            href="/auth"
            className="px-5 py-2 bg-navy text-white text-[13px] font-semibold rounded-[6px] hover:bg-navy-dark transition-colors"
          >
            Join Now
          </Link>
        </div>

        {/* Burger — mobile */}
        <button
          className="ml-auto flex md:hidden flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block h-0.5 w-6 bg-navy transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-navy transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-navy transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-[#E8ECF4] bg-white px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors hover:bg-navy/5 hover:text-navy ${
                  pathname === link.href ? 'text-navy font-semibold' : 'text-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E8ECF4] pt-4">
            <Link
              href="/auth"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg border border-[#E8ECF4] px-4 py-2 text-center text-[13px] font-medium text-navy hover:bg-gray-50 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-navy px-4 py-2 text-center text-[13px] font-semibold text-white hover:bg-navy-dark transition-colors"
            >
              Join Now
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
