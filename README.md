# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# M&M Shop - React E-commerce Project

Полнофункциональный React-проект магазина женской одежды с интеграцией HTTP-методов для лабораторной работы.

## Требования

- **Node.js** 16+ и **npm** 8+
- Git

## Быстрый старт

### 1. Установка зависимостей
npm install

### 2. Запуск dev-сервера
npm run dev

Откроется браузер на `http://localhost:5173`

### 3. Сборка для production

npm run build

## Структура проекта
src/
├── pages/ # Страницы приложения
│ ├── Home.jsx # Главная страница
│ ├── Catalog.jsx # Каталог товаров
│ ├── Product.jsx # Карточка товара
│ ├── Wishlist.jsx # Избранное
│ └── Admin.jsx # Панель управления (ЛР)
├── components/ # Переиспользуемые компоненты
├── data/ # Данные и константы
├── api.js # Модуль работы с API
└── App.jsx # Главный компонент