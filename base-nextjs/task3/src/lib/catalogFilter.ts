export const CATEGORIES = ["frontend", "fullstack", "quality"] as const;

export type Category = (typeof CATEGORIES)[number];

export type CatalogSearchParams = Record<
  string,
  string | string[] | undefined
>;

// Неизвестная или повторённая category не считается фильтром: показываем все курсы.
export const parseCategory = (
  value: string | string[] | undefined,
): Category | undefined => CATEGORIES.find((category) => category === value);

export const filterCourses = <T extends { category: string }>(
  courses: T[],
  value: string | string[] | undefined,
) => {
  const category = parseCategory(value);
  return category
    ? courses.filter((course) => course.category === category)
    : courses;
};

// Меняет только category (без неё — удаляет), остальные параметры URL сохраняет.
export const getCatalogHref = (
  searchParams: CatalogSearchParams,
  category?: Category,
) => {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "category" || value === undefined) continue;
    for (const item of [value].flat()) query.append(key, item);
  }

  if (category) query.set("category", category);

  const search = query.toString();
  return search ? `/catalog?${search}` : "/catalog";
};
