"use client";

import Link from "next/link";
import { useEffect } from "react";

type CourseErrorProps = {
  error: unknown;
  retry: () => void;
};

const CourseError = ({ error, retry }: CourseErrorProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="course-error" role="alert">
      <h2 className="course-error__title">Не удалось загрузить курс</h2>
      <p className="status">Попробуйте ещё раз или вернитесь в каталог.</p>
      <div className="course-error__actions">
        {/* retry заново запрашивает данные с сервера, reset только перерисовал бы ту же ошибку */}
        <button type="button" className="button" onClick={() => retry()}>
          Повторить
        </button>
        <Link href="/catalog">В каталог</Link>
      </div>
    </section>
  );
};

export default CourseError;
