export default async function PageLeconPage({
  params,
}: {
  params: Promise<{ id: string; lessonId: string }>
}) {
  const { id, lessonId } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Leçon</h1>
      <p className="mt-2 text-gray-600">
        Cours ID : {id} — Leçon ID : {lessonId}
      </p>
    </div>
  )
}
