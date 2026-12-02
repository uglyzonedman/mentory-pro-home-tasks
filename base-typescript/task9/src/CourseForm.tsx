import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Course } from "./types";
import {
  toDraft,
  validateDraft,
  TITLE_MAX,
  type CourseDraft,
  type CourseFormValues,
  type DraftErrors,
} from "./courseDraft";

type Props = {
  course: Course;
  onSubmit: (values: CourseFormValues) => void;
};

export const CourseForm = ({ course, onSubmit }: Props) => {
  const [draft, setDraft] = useState<CourseDraft>(() => toDraft(course));
  const [errors, setErrors] = useState<DraftErrors>({});
  const titleLength = draft.title.trim().length;

  function handleChange(field: keyof CourseDraft) {
    return (e: ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      setDraft((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateDraft(draft);

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setDraft({
      title: result.values.title,
      seats: String(result.values.seats),
    });
    onSubmit(result.values);
  }

  function handleCancel() {
    setDraft(toDraft(course));
    setErrors({});
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <p
        className={
          errors.title ? "form__field form__field--invalid" : "form__field"
        }
      >
        <label className="form__label">
          Название
          <input
            name="title"
            value={draft.title}
            onChange={handleChange("title")}
            aria-invalid={errors.title ? true : undefined}
            aria-describedby="title-hint title-error"
          />
        </label>
        <span className="form__row">
          <span className="form__error" id="title-error" role="alert">
            {errors.title}
          </span>
          <small
            id="title-hint"
            className={
              titleLength > TITLE_MAX
                ? "form__hint form__hint--over"
                : "form__hint"
            }
          >
            {titleLength}/{TITLE_MAX}
          </small>
        </span>
      </p>
      <p
        className={
          errors.seats ? "form__field form__field--invalid" : "form__field"
        }
      >
        <label className="form__label">
          Места
          <input
            name="seats"
            inputMode="numeric"
            value={draft.seats}
            onChange={handleChange("seats")}
            aria-invalid={errors.seats ? true : undefined}
            aria-describedby="seats-error"
          />
        </label>
        <span className="form__error" id="seats-error" role="alert">
          {errors.seats}
        </span>
      </p>
      <div className="form__actions">
        <button type="submit">Сохранить</button>
        <button type="button" onClick={handleCancel}>
          Отменить
        </button>
      </div>
    </form>
  );
};
