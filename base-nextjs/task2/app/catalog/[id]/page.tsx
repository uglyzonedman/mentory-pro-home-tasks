export default async function CatalogIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  console.log("CatalogIdPage params:", id);

  return <div>CatalogIdPage</div>;
}
