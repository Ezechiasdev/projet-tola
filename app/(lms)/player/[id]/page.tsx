export default async function LecteurCoursPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Lecteur de cours</h1>
      <p className="mt-2 text-gray-600">Cours ID : {id}</p>
    </div>
  )
}
