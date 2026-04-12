export default async function ClassementConcoursPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Classement & Résultats</h1>
      <p className="mt-2 text-gray-600">Concours ID : {id} — Consultez les résultats et le classement final.</p>
    </div>
  )
}
