import { parseCourses } from "./parseCourses";

type Props = {
  name: string;
  input: unknown;
};

export function CourseSource({ name, input }: Props) {
  const result = parseCourses(input);

  return (
    <section className="block">
      <h2 className="block__title">
        <code>{name}</code>
        <span
          className={
            result.ok
              ? "block__title-badge block__title-badge--ok"
              : "block__title-badge block__title-badge--fail"
          }
        >
          {result.ok ? `курсов: ${result.data.length}` : "ошибка"}
        </span>
      </h2>
      {result.ok ? (
        <ul className="courses">
          {result.data.map((c) => (
            <li key={c.id} className="course">
              <span className="course__title">{c.title}</span>
              <span className="course__meta">
                {c.category} · мест: {c.seats} · v{c.version}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="error" role="alert">
          Данные не прошли проверку. <code>{result.error.path}</code>:{" "}
          {result.error.message}
        </p>
      )}
    </section>
  );
}
