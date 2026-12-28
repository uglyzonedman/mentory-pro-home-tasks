# Task 4 — title template и generateMetadata

Развитие task3: у приложения общий шаблон заголовка и описание, а у страницы курса
`title` берётся из данных курса.

## Что внутри

- `app/layout.tsx` — общие `metadata`: `title.template` «%s | Курсы», `title.default` и `description`.
- `app/catalog/page.server.tsx`, `app/catalog/page.static.tsx` — `title` каталога.
- `app/catalog/[id]/page.tsx` — `generateMetadata`: `title` курса, для неизвестного id — «Курс не найден».
- `src/lib/getCourse.ts` — загрузчик в `cache` из React: метаданные и страница делят один вызов.

## Что проверяем

| Действие | Ожидание |
| --- | --- |
| Открыть `/` | `Курсы` |
| Открыть `/catalog` | `Каталог \| Курсы` |
| Открыть `/catalog/react` напрямую | `React-интерфейсы \| Курсы` |
| Открыть `/catalog/next` напрямую | `Серверный rendering \| Курсы` |
| Открыть `/catalog/unknown` | `Курс не найден \| Курсы` и страница not-found |
| `SIMULATE_ERROR = true`, открыть `/catalog/react` | `Курс \| Курсы`, текста ошибки в метаданных нет |

## Запуск

```bash
pnpm install
pnpm dev --hostname 127.0.0.1
```

Продакшен:

```bash
pnpm build
pnpm start --hostname 127.0.0.1
```

На GitHub Pages лежит статическая демо-версия без сервера: страницы курсов собраны заранее,
а неизвестный id показывает 404 от GitHub.
