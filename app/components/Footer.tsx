import Link from 'next/link'

const platformLinks = [
  { label: 'Programs',     href: '/courses'  },
  { label: 'Competitions', href: '/contests' },
  { label: 'Resources',    href: '/courses'  },
  { label: 'Pricing',      href: '/payment'  },
]
const companyLinks = [
  { label: 'About',    href: '/about'   },
  { label: 'Team',     href: '/about'   },
  { label: 'Careers',  href: '/contact' },
  { label: 'Contact',  href: '/contact' },
]
const socials = [
  { label: 'ig', href: '#' },
  { label: 'li', href: '#' },
  { label: 'tw', href: '#' },
  { label: 'yt', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-tola-black px-9 pt-9 pb-5">
      <div className="grid grid-cols-[1.8fr_1fr_1fr_1fr] gap-6 mb-7">
        {/* Brand */}
        <div>
          <div className="text-[18px] font-bold text-white tracking-[3px] mb-1.5">TOLA</div>
          <div className="text-[11px] text-gold-light tracking-[1px] mb-2.5">
            The Oratory &amp; Leadership Academy
          </div>
          <p className="text-[11px] text-white/35 leading-[1.7]">
            Empowering young leaders through communication excellence — across 50+ countries worldwide.
          </p>
        </div>

        {/* Platform */}
        <div>
          <p className="text-[10px] font-bold text-white/35 uppercase tracking-[2px] mb-3">Platform</p>
          {platformLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block text-[11px] text-white/50 mb-1.5 hover:text-white/80 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Company */}
        <div>
          <p className="text-[10px] font-bold text-white/35 uppercase tracking-[2px] mb-3">Company</p>
          {companyLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block text-[11px] text-white/50 mb-1.5 hover:text-white/80 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Connect */}
        <div>
          <p className="text-[10px] font-bold text-white/35 uppercase tracking-[2px] mb-3">Connect</p>
          <div className="flex gap-2">
            {socials.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="w-7 h-7 rounded-[6px] bg-white/[0.06] flex items-center justify-center text-[10px] font-semibold text-white/40 hover:text-white/70 hover:bg-white/10 transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06] pt-4 flex justify-between items-center">
        <span className="text-[10px] text-white/25">Copyright © 2025 TOLA. All rights reserved.</span>
        <span className="text-[10px] text-white/25">Privacy Policy · Terms of Service</span>
      </div>
    </footer>
  )
}
