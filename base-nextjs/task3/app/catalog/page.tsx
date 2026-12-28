import { Suspense } from "react";
import { CategoryFilter } from "@/src/components/CategoryFilter";
import { CourseCatalog } from "@/src/components/CourseCatalog";
import courses from "@/src/consts/courses.json";
import { parseCategory } from "@/src/lib/catalogFilter";

type CatalogProps = Pick<PageProps<"/catalog">, "searchParams">;

const FilteredCatalog = async ({ searchParams }: CatalogProps) => {
  const params = await searchParams;
  const category = parseCategory(params.category);

  return (
    <>
      <CategoryFilter searchParams={params} />
      <CourseCatalog
        courses={
          category
            ? courses.filter((course) => course.category === category)
            : courses
        }
      />
    </>
  );
};

// searchParams известны только во время запроса, поэтому читаем их внутри Suspense.
const CatalogPage = ({ searchParams }: CatalogProps) => {
  return (
    <Suspense
      fallback={
        <p className="status" role="status">
          Загружаем каталог…
        </p>
      }
    >
      <FilteredCatalog searchParams={searchParams} />
    </Suspense>
  );
};

export default CatalogPage;
