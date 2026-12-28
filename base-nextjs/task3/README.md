# Task 3 — фильтр в URL и безопасный редирект

Развитие task2: каталог курсов на Next.js App Router, где фильтр по категории
хранится в URL, а старый адрес `/courses` перенаправляет на `/catalog`.

## Что внутри

- `app/catalog/page.server.tsx` — серверная страница: читает `searchParams` и фильтрует курсы.
- `src/lib/catalogFilter.ts` — проверка `category` и сборка ссылок с сохранением остальных параметров.
- `src/components/CategoryFilter.tsx` — ссылки-фильтры и «Сбросить фильтр».
- `src/components/CourseCatalog.tsx` — поиск по названию и таблица со ссылками `Link` на курсы.
- `app/courses/route.server.ts` — редирект со старого адреса.
- `src/lib/getSafeReturnTo.ts` — пропускает в `returnTo` только локальный путь.
- `app/catalog/page.static.tsx`, `app/courses/page.static.tsx` — клиентские варианты для GitHub Pages.
- `next.config.ts` — через `pageExtensions` берёт `*.server` или, при заданном `BASE_PATH`, `*.static`.

## Что проверяем

| Действие | Ожидание |
| --- | --- |
| Открыть `/catalog?category=frontend` напрямую | 2 курса, фильтр подсвечен |
| Выбрать фильтр, открыть курс, нажать «Назад» | URL и фильтр восстановлены |
| «Сбросить фильтр» на `/catalog?category=frontend&from=mail` | Остаётся `/catalog?from=mail` |
| `/courses` | Редирект на `/catalog` |
| `/courses?returnTo=/catalog/react` | Редирект на `/catalog/react` |
| `/courses?returnTo=https://example.com` | Редирект на `/catalog` |
| `/courses?returnTo=//example.com` | Редирект на `/catalog` |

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

Основное решение серверное, проверять его нужно этими командами. На GitHub Pages сервера
нет: там демо, где фильтр и переход с `/courses` выполняет клиент.
