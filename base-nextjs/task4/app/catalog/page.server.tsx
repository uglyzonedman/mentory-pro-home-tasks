import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryFilter } from "@/src/components/CategoryFilter";
import { CourseCatalog } from "@/src/components/CourseCatalog";
import courses from "@/src/consts/courses.json";
import { filterCourses, type CatalogSearchParams } from "@/src/lib/catalogFilter";

export const metadata: Metadata = {
  title: "Каталог",
};

type CatalogProps = {
  searchParams: Promise<CatalogSearchParams>;
};

const FilteredCatalog = async ({ searchParams }: CatalogProps) => {
  const params = await searchParams;

  return (
    <>
      <CategoryFilter searchParams={params} />
      <CourseCatalog courses={filterCourses(courses, params.category)} />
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
