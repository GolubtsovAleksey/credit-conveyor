# Frontend — Кредитный конвейер (NeoBank)

Клиентская часть приложения **NeoBank**: главная страница (`/`) и страница оформления кредитной карты (`/loan`).

## Стек

- **React 19 + TypeScript + Vite** (с path aliases `@app/*`, `@pages/*`, `@widgets/*`, `@features/*`, `@entities/*`, `@shared/*`)
- **React Router** (`Layout` с `<Outlet />`, `React.lazy` + `Suspense`)
- **React Hook Form + Zod** — валидация формы прескоринга
- **SCSS + БЭМ** — стилизация без сторонних UI-библиотек
- **ESLint + Prettier**

---

## Запуск и команды

Все команды выполняются из папки `frontend/`:

```bash
cd frontend

npm install       # установка зависимостей (один раз)
npm run dev       # запуск dev-сервера (http://localhost:5173/)
npm run lint      # проверка линтером (ESLint)
npm run build     # проверка типов и продакшн-сборка в dist/

