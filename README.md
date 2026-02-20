# BEAR COMP — production-ready full-stack сайт

Полнофункциональный сайт компьютерного магазина **BEAR COMP (Ростов-на-Дону)** на стеке **React + Node.js**.

## Что реализовано
- Премиальная минималистичная главная страница: Hero, CTA, доверие, витрина, калькулятор, квиз, отзывы, доставка/оплата/гарантия, контакты.
- Каталог с фильтрами и карточка конкретной сборки.
- Страницы услуг: сборка на заказ, ремонт/апгрейд, о компании, политики.
- Калькулятор сборки в 2 режимах: по бюджету и по компонентам.
- Лид-магнит квиз (6+ вопросов) с рекомендациями 1-3 конфигураций.
- Анти-спам (honeypot), обязательное согласие.
- Серверные интеграции: email + webhook + опциональный Google Sheets CSV источник.
- Админка для live-редактирования данных через защищённый `ADMIN_TOKEN`.
- Для цен/остатков/сроков везде отображается `updatedAt` и статус (actual/estimate/unavailable).

## Быстрый старт
```bash
npm install
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`

## Переменные окружения (`backend/.env`)
```env
PORT=4000
ADMIN_TOKEN=change_me

# Email лидов
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
LEADS_EMAIL=

# Webhook (Telegram/VK/CRM/Make/Zapier)
WEBHOOK_URL=

# Google Sheets CSV (публичный export URL)
GOOGLE_SHEETS_CSV_URL=
```

## Управление данными
- Основные данные лежат в `backend/data/store.json`.
- Админ-страница: `/admin` (загрузка/сохранение JSON по токену).
- Чеклист обновлений:
  1. Добавить/изменить сборку в `builds`.
  2. Обновить `updatedAt` у цен/наличия.
  3. Проверить `calculatorProfiles` и `quizRules`.
  4. Обновить `trustMetrics`, `contacts`, `reviews`, `offers`.

## Проверка
```bash
npm run check
```
