export default async function CertificatPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Certificat</h1>
      <p className="mt-2 text-gray-600">Certificat ID : {id}</p>
    </div>
  )
}
