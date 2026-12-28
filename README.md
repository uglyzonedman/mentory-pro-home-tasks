# mentory-pro-home-tasks

Домашние задания курса. Все собранные задачи: https://uglyzonedman.github.io/mentory-pro-home-tasks/

## Структура

```
<раздел>/<задача>/   ← отдельный Vite- или Next.js-проект
```

| Задача | Суть |
| --- | --- |
| [advanced-react/task1](advanced-react/task1) | Рендер vs изменение DOM, реконсиляция, cleanup подписки в `useEffect` |
| [advanced-react/task2](advanced-react/task2) | Ререндеры списка карточек, запись выбора в `localStorage` |
| [advanced-react/task5](advanced-react/task5) | Композиция через слоты: `Panel` с `title`, `children` и `actions`, фильтр курсов по категории |
| [advanced-react/task6](advanced-react/task6) | Управляемый (`useState`) и неуправляемый (`useRef`) фильтр курсов с подписанными полями |
| [advanced-react/task7](advanced-react/task7) | Container / View: `CourseCatalogContainer` со стейтом и фильтром, презентационный `CourseListView` |
| [advanced-react/task8](advanced-react/task8) | Подъём состояния: `App` хранит поиск, категорию и выбор, `FilterPanel` и `CourseListView` получают всё через пропсы |
| [advanced-react/task9](advanced-react/task9) | `useMemo`: сортировка 2000 курсов с замером времени, сравнение списка с мемоизацией и без |
| [advanced-react/task10](advanced-react/task10) | `React.memo` + `useCallback` / `useMemo`: стабильные `onSelect` и `options`, лог изменившихся пропсов `CoursePicker` |
| [advanced-react/task11](advanced-react/task11) | Кастомный hook `useFavorites`: `CourseList` и `FavoritesPanel` делят избранное через `App`, два отдельных вызова hook независимы |
| [advanced-react/task12](advanced-react/task12) | Производные данные: `App` хранит только `query`, `selectedId` и избранное, а отфильтрованный список, выбранный курс и счётчики вычисляет на лету |
| [base-typescript/task1](base-typescript/task1) | Типизация пропсов: `Course`, `CourseCardProps`, проверка ошибки типа через `@ts-expect-error` |
| [base-typescript/task2](base-typescript/task2) | Типизированная форма: `FormValues`, `FormErrors`, валидация с результатом `ValidResult \| InvalidResult` |
| [base-typescript/task3](base-typescript/task3) | Типизированный хук `useSelection`: `UseSelectionResult`, независимые представления — кнопки и выпадающий список |
| [base-typescript/task4](base-typescript/task4) | Дженерик `groupBy<T>`: группировка курсов и заявок с сохранением типа, проверки через `@ts-expect-error` |
| [base-typescript/task5](base-typescript/task5) | Дженерик-компонент `Table<T>`: `Column<T>` с типизированным `render`, ключи через `getRowKey`, `emptyText`, проверки через `@ts-expect-error` |
| [base-typescript/task6](base-typescript/task6) | Utility types: `CourseEdit = Partial<Pick<Course, "title" \| "seats">>`, `CoursePreview`, `applyEdit` с `Readonly`-входом без мутаций, проверки через `@ts-expect-error` |
| [base-typescript/task7](base-typescript/task7) | DTO → модель: type guard `isCourseDto(value: unknown)`, маппер `toCourseModel` в `CourseModel` с `available`, отбрасывание невалидных записей |
| [base-typescript/task8](base-typescript/task8) | Проверка JSON: `parseCourses(input: unknown)` → `ParseResult` (`{ ok: true, data }` \| `{ ok: false, error }`), ошибка с путём до поля вроде `$[0].title` |
| [base-typescript/task9](base-typescript/task9) | Форма курса: строковый `CourseDraft`, `validateDraft` → `DraftResult`, наружу уходят `CourseFormValues` с `seats: number`, отмена возвращает черновик к сохранённому |
| [base-typescript/task10](base-typescript/task10) | Каталог курсов: `parseCourses(unknown)` → `Table<T>` → `CourseForm`, три источника (валидный, пустой, повреждённый), сохранение увеличивает `version` |
| [base-nextjs/task1](base-nextjs/task1) | App Router: общий `layout` с навигацией и подсветкой активной ссылки, вложенный layout `/catalog`, таблица курсов из JSON |
| [base-nextjs/task2](base-nextjs/task2) | Динамический маршрут `/catalog/[id]`: `loading`, `not-found` и `error` для сегмента, загрузчик с задержкой и переключателем ошибки, восстановление через `retry` |
| [base-nextjs/task3](base-nextjs/task3) | Фильтр `category` в `searchParams`, ссылки `Link` на курсы, старый `/courses` → `/catalog` с проверкой `returnTo` |
| [base-nextjs/task4](base-nextjs/task4) | Метаданные: общий `title.template` и `description`, `generateMetadata` с названием курса, `not-found` для неизвестного id |

## Деплой

При пуше в `main` GitHub Actions запускает `scripts/build-site.mjs`: он собирает каждую
задачу в `_site/<раздел>/<задача>/` и генерирует главную страницу со ссылками.
Next.js-проекты собираются статическим экспортом (`output: "export"`): скрипт передаёт
`BASE_PATH` с подпапкой на Pages, а `next.config.ts` включает экспорт только при его наличии.
Чтобы добавить домашку — просто создай новую папку `<раздел>/<задача>` с Vite- или Next.js-проектом.
