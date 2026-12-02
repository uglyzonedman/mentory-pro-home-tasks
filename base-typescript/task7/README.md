# Task 7 — DTO → модель

С сервера приходят «сырые» данные в формате `snake_case`. Они проверяются type guard'ом,
переводятся в модель приложения, и UI работает только с моделью.

## Что внутри

- `courseDto.ts` — `CourseDto` (`course_id`, `course_title`, `seats_available`) и
  `CourseModel` (`id`, `title`, `seats`, `available`).
  - `isCourseDto(value: unknown): value is CourseDto` проверяет, что это объект с непустыми
    строками и целым `seats_available >= 0`.
  - `toCourseModel` — чистый маппер: на каждый вызов создаёт новый объект,
    `available = seats > 0`.
- `rawDtos.ts` — `unknown[]`: две валидные записи и две битые (`null`-название, строка
  вместо числа, числовой id, отрицательные места).
- `CourseCard` — получает только `CourseModel`, про DTO не знает.
- `App` — карточки курсов, отклонённые записи и список рантайм-проверок.

## Что проверяем

| Проверка | Ожидание |
| --- | --- |
| `seats_available: 0` | `available: false` |
| `seats_available: 8` | `available: true` |
| Два вызова `toCourseModel` на одном DTO | Эквивалентны, но это разные объекты |
| Исходный DTO | Не изменился |
| Невалидные записи | Отброшены (2 шт.) |

## Запуск

```bash
npm install
npm run dev
```
