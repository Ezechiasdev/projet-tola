export default async function SoumissionCandidaturePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Soumission de candidature</h1>
      <p className="mt-2 text-gray-600">Concours ID : {id} — Déposez votre candidature pour ce concours.</p>
    </div>
  )
}
