import { useState } from "react";
import { fixtures, type FixtureName } from "./fixtures";
import { parseCourses, type ParseResult } from "./parseCourses";
import { CourseTable } from "./CourseTable";
import { CourseForm } from "./CourseForm";
import type { CourseFormValues } from "./courseDraft";

export default function App() {
  const [fixture, setFixture] = useState<FixtureName>("valid");
  const [result, setResult] = useState<ParseResult>(() =>
    parseCourses(fixtures.valid.data),
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function handleFixtureChange(name: FixtureName) {
    setFixture(name);
    setResult(parseCourses(fixtures[name].data));
    setSelectedId(null);
  }

  function handleSave(id: string, values: CourseFormValues) {
    setResult((prev) =>
      prev.ok
        ? {
            ok: true,
            data: prev.data.map((c) =>
              c.id === id ? { ...c, ...values, version: c.version + 1 } : c,
            ),
          }
        : prev,
    );
  }

  const selected = result.ok
    ? (result.data.find((c) => c.id === selectedId) ?? null)
    : null;

  return (
    <main>
      <h1>Каталог курсов</h1>

      <fieldset className="sources">
        <legend className="sources__legend">Источник данных</legend>
        {(Object.keys(fixtures) as FixtureName[]).map((name) => (
          <label key={name} className="sources__item">
            <input
              type="radio"
              name="fixture"
              checked={fixture === name}
              onChange={() => handleFixtureChange(name)}
            />
            {fixtures[name].label}
          </label>
        ))}
      </fieldset>

      {result.ok ? (
        <>
          <p className="status">Загружено курсов: {result.data.length}</p>
          <CourseTable
            courses={result.data}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          {selected && (
            <section className="block">
              <div className="block__head">
                <h2 className="block__title">
                  Редактирование: <code>{selected.id}</code>
                </h2>
                <button
                  type="button"
                  className="button-secondary"
                  onClick={() => setSelectedId(null)}
                >
                  Закрыть
                </button>
              </div>
              <CourseForm
                key={selected.id}
                course={selected}
                onSubmit={(values) => handleSave(selected.id, values)}
              />
            </section>
          )}
        </>
      ) : (
        <p className="error" role="alert">
          Не удалось загрузить данные: <code>{result.error.path}</code> —{" "}
          {result.error.message}
        </p>
      )}
    </main>
  );
}
