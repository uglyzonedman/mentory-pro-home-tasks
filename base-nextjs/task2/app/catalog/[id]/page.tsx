import courses from "@/src/consts/courses.json";
import { getCourse } from "@/src/lib/getCourse";
import Link from "next/link";
import { notFound } from "next/navigation";

// Для статического экспорта на GitHub Pages: список страниц курсов известен при сборке.
export const generateStaticParams = () =>
  courses.map((course) => ({ id: course.id }));

export default async function CatalogIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const currentCourse = await getCourse(id);

  if (!currentCourse) {
    notFound();
  }

  console.log("CatalogIdPage params:", id);

  const isFull = currentCourse.seats === 0;

  return (
    <>
      <Link href="/catalog" className="back-link">
        ← Все курсы
      </Link>
      <article className="course">
        <div className="course__header">
          <h2 className="course__title">{currentCourse.title}</h2>
          <span className="badge">{currentCourse.category}</span>
        </div>
        <dl className="course__facts">
          <div className="course__fact">
            <dt>Свободных мест</dt>
            <dd className={isFull ? "seats--empty" : undefined}>
              {isFull ? "нет мест" : currentCourse.seats}
            </dd>
          </div>
          <div className="course__fact">
            <dt>Версия</dt>
            <dd>{currentCourse.version}</dd>
          </div>
        </dl>
      </article>
    </>
  );
}
