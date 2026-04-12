export default async function QuizPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Interface de quiz</h1>
      <p className="mt-2 text-gray-600">Quiz ID : {id}</p>
    </div>
  )
}
