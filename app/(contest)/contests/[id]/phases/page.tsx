export default async function PhasesConcoursPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Phases du concours</h1>
      <p className="mt-2 text-gray-600">Concours ID : {id} — Suivez les différentes étapes du concours.</p>
    </div>
  )
}
