export default async function ReglementConcoursPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Règlement du concours</h1>
      <p className="mt-2 text-gray-600">Concours ID : {id} — Consultez les règles et conditions de participation.</p>
    </div>
  )
}
