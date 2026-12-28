import Link from "next/link";
import {
  CATEGORIES,
  getCatalogHref,
  parseCategory,
  type CatalogSearchParams,
} from "@/src/lib/catalogFilter";

type CategoryFilterProps = {
  searchParams: CatalogSearchParams;
};

export const CategoryFilter = ({ searchParams }: CategoryFilterProps) => {
  const selected = parseCategory(searchParams.category);

  return (
    <nav className="filter" aria-label="Фильтр по категории">
      {CATEGORIES.map((category) => {
        const active = category === selected;

        return (
          <Link
            key={category}
            href={getCatalogHref(searchParams, category)}
            className={active ? "nav__link nav__link--active" : "nav__link"}
            aria-current={active ? "true" : undefined}
          >
            {category}
          </Link>
        );
      })}
      {searchParams.category !== undefined && (
        <Link href={getCatalogHref(searchParams)} className="filter__reset">
          Сбросить фильтр
        </Link>
      )}
    </nav>
  );
};
