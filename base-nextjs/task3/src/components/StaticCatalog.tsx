"use client";

import { useSearchParams } from "next/navigation";
import { CategoryFilter } from "@/src/components/CategoryFilter";
import { CourseCatalog } from "@/src/components/CourseCatalog";
import courses from "@/src/consts/courses.json";
import { filterCourses, type CatalogSearchParams } from "@/src/lib/catalogFilter";

export const StaticCatalog = () => {
  const query = useSearchParams();
  const params: CatalogSearchParams = {};

  for (const key of query.keys()) {
    const values = query.getAll(key);
    params[key] = values.length > 1 ? values : values[0];
  }

  return (
    <>
      <CategoryFilter searchParams={params} />
      <CourseCatalog courses={filterCourses(courses, params.category)} />
    </>
  );
};
