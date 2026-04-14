# Todo App (Fullstack)

Простой менеджер задач с разделением на бэкенд (Django) и фронтенд (React).

## Особенности
- Регистрация и логин пользователей на токенах.
- Полный CRUD задач (создание, просмотр, удаление, статус "готово").
- Приватные маршруты (задачи видит только их владелец).

## Как запустить

### 1. Бэкенд
Python 3.11+.
```bash
cd todobackend
python manage.py migrate
python manage.py runserver
```
Сервер запустится на `http://127.0.0.1:8000`.

### 2. Фронтенд
Node.js.
```bash
cd todofrontend
npm install
npm run dev
```
Фронт будет доступен на `http://localhost:5173`.

## Структура папок
- `todobackend/` — серверная часть на Django.
- `todofrontend/` — клиентская часть на React.
