import { Suspense } from "react";
import { StaticCatalog } from "@/src/components/StaticCatalog";

// Вариант для GitHub Pages: сервера там нет, поэтому category читает клиент.
const CatalogPage = () => {
  return (
    <Suspense
      fallback={
        <p className="status" role="status">
          Загружаем каталог…
        </p>
      }
    >
      <StaticCatalog />
    </Suspense>
  );
};

export default CatalogPage;
