import UserNavbar from '@/app/components/user/UserNavbar'
import UserSidebar from '@/app/components/user/UserSidebar'

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-tola-gray">
      <UserNavbar />
      <div className="flex flex-1">
        <UserSidebar />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
      {/* Footer */}
      <footer className="bg-navy-dark px-8 py-4 flex justify-between items-center">
        <span className="text-[13px] font-bold tracking-[2px]" style={{ color: 'rgba(255,255,255,0.4)' }}>
          TOLA
        </span>
        <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
          © 2025 TOLA International
        </span>
      </footer>
    </div>
  )
}
