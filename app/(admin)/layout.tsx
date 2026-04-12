export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <aside className="hidden w-64 shrink-0 border-r border-gray-700 bg-gray-900 lg:block">
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Administration
          </p>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
