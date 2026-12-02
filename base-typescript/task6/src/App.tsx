import { applyEdit, toPreview } from "./courseEdit";
import { courses } from "./consts/courses";

const original = courses[0];
const before = JSON.stringify(original);

const edited = applyEdit(original, {
  title: "React: обновлённый курс",
  seats: 0,
});
const onlySeats = applyEdit(original, { seats: 3 });

const sneaky = { title: "Хитрый edit", id: "hacked", version: 99 };
const sneakyResult = applyEdit(original, sneaky);

const checks = [
  {
    name: "исходный объект не изменился",
    ok: JSON.stringify(original) === before,
  },
  { name: "applyEdit вернул новый объект", ok: edited !== original },
  { name: "seats: 0 сохранился", ok: edited.seats === 0 },
  {
    name: "id и version не изменились",
    ok: edited.id === original.id && edited.version === original.version,
  },
  {
    name: "лишние id/version из переменной игнорируются",
    ok: sneakyResult.id === "react" && sneakyResult.version === 1,
  },
];

export default function App() {
  return (
    <main>
      <h1>
        <code>applyEdit</code>
      </h1>

      <section className="block">
        <h2 className="block__title">Исходный курс</h2>
        <pre className="saved">{JSON.stringify(original, null, 2)}</pre>
      </section>

      <section className="block">
        <h2 className="block__title">
          <code>{"applyEdit(original, { title, seats: 0 })"}</code>
        </h2>
        <pre className="saved">{JSON.stringify(edited, null, 2)}</pre>
      </section>

      <section className="block">
        <h2 className="block__title">
          <code>{"applyEdit(original, { seats: 3 })"}</code>
        </h2>
        <pre className="saved">{JSON.stringify(onlySeats, null, 2)}</pre>
      </section>

      <section className="block">
        <h2 className="block__title">
          <code>toPreview(original)</code>
        </h2>
        <pre className="saved">{JSON.stringify(toPreview(original))}</pre>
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
