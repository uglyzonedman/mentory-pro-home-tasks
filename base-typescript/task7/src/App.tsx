import { isCourseDto, toCourseModel } from "./courseDto";
import { rawDtos } from "./rawDtos";
import { CourseCard } from "./CourseCard";

const validDtos = rawDtos.filter(isCourseDto);
const invalid = rawDtos.filter((item) => !isCourseDto(item));
const models = validDtos.map(toCourseModel);

const sample = validDtos[0];
const sampleBefore = JSON.stringify(sample);
const first = toCourseModel(sample);
const second = toCourseModel(sample);

const zero = models.find((m) => m.seats === 0);
const eight = models.find((m) => m.seats === 8);

const checks = [
  { name: "seats 0 → available false", ok: zero?.available === false },
  { name: "seats 8 → available true", ok: eight?.available === true },
  {
    name: "два преобразования эквивалентны",
    ok: JSON.stringify(first) === JSON.stringify(second),
  },
  { name: "это разные объекты", ok: first !== second },
  { name: "DTO не изменился", ok: JSON.stringify(sample) === sampleBefore },
  { name: "невалидные записи отброшены (2)", ok: invalid.length === 2 },
];

export default function App() {
  return (
    <main>
      <h1>DTO → модель</h1>

      <section className="block">
        <h2 className="block__title">
          Курсы (UI получает только <code>CourseModel</code>)
        </h2>
        <ul className="courses">
          {models.map((m) => (
            <CourseCard key={m.id} course={m} />
          ))}
        </ul>
      </section>

      <section className="block">
        <h2 className="block__title">Отклонённые записи</h2>
        <pre className="saved">{JSON.stringify(invalid, null, 2)}</pre>
      </section>

      <section className="block">
        <h2 className="block__title">Проверки</h2>
        <ul className="checks">
          {checks.map((c) => (
            <li
              key={c.name}
              className={
                c.ok
                  ? "checks__item checks__item--ok"
                  : "checks__item checks__item--fail"
              }
            >
              <span className="checks__mark" aria-hidden="true">
                {c.ok ? "✓" : "✕"}
              </span>
              {c.name}
              <span className="visually-hidden">
                {c.ok ? " — пройдена" : " — не пройдена"}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
