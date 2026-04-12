export default function InstructorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white lg:block">
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Espace formateur
          </p>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
