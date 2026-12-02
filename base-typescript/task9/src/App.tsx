import { useState } from "react";
import type { Course } from "./types";
import type { CourseFormValues } from "./courseDraft";
import { CourseForm } from "./CourseForm";

const initialCourse: Course = {
  id: "react",
  title: "React-интерфейсы",
  category: "frontend",
  seats: 12,
  version: 1,
};

export default function App() {
  const [course, setCourse] = useState<Course>(initialCourse);
  const [lastSubmit, setLastSubmit] = useState<CourseFormValues | null>(null);

  function handleSubmit(values: CourseFormValues) {
    setLastSubmit(values);
    setCourse((prev) => ({ ...prev, ...values }));
  }

  return (
    <main>
      <h1>Форма курса</h1>
      <CourseForm course={course} onSubmit={handleSubmit} />

      <h2>Сохранённая запись</h2>
      <pre className="saved">{JSON.stringify(course, null, 2)}</pre>

      <h2>Последний успешный submit</h2>
      {lastSubmit === null ? (
        <p className="empty">Ещё не было</p>
      ) : (
        <ul className="submit">
          <li>
            title: «{lastSubmit.title}» <code>{typeof lastSubmit.title}</code>
          </li>
          <li>
            seats: {lastSubmit.seats} <code>{typeof lastSubmit.seats}</code>
          </li>
        </ul>
      )}
    </main>
  );
}
