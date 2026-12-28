import { Suspense } from "react";
import { StaticRedirect } from "@/src/components/StaticRedirect";

// Вариант для GitHub Pages: вместо HTTP-редиректа переход выполняет клиент.
const CoursesPage = () => {
  return (
    <Suspense>
      <StaticRedirect />
    </Suspense>
  );
};

export default CoursesPage;
