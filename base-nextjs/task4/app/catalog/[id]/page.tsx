import courses from "@/src/consts/courses.json";
import { getCourse } from "@/src/lib/getCourse";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Для статического экспорта на GitHub Pages: список страниц курсов известен при сборке.
export const generateStaticParams = () =>
  courses.map((course) => ({ id: course.id }));

type CoursePageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({
  params,
}: CoursePageProps): Promise<Metadata> => {
  const { id } = await params;

  try {
    const course = await getCourse(id);
    return { title: course ? course.title : "Курс не найден" };
  } catch {
    // Ошибку покажет error.tsx, её текст в метаданные не передаём.
    return { title: "Курс" };
  }
};

export default async function CatalogIdPage({ params }: CoursePageProps) {
  const { id } = await params;

  const currentCourse = await getCourse(id);

  if (!currentCourse) {
    notFound();
  }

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
