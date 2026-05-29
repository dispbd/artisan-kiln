# The Artisan Kiln — Ceramic Tile Order App

Одностраничное приложение для заказа керамической плитки с интерактивным инструментом дизайна.

## Запуск проекта

```bash
npm install
npm run dev      # Dev-сервер на http://localhost:3000
npm test         # Запуск unit-тестов
npm run build    # Production build
```

## Стек технологий

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4** (кастомная тема через `@theme` в `src/app/globals.css`)
- **Redux Toolkit + React-Redux** (корзина и состояние сетки)
- **Framer Motion** (анимации)
- **Jest** (unit-тесты)

## Архитектура

```
src/
  app/               # Next.js App Router
    globals.css      # Tailwind @theme — кастомные цвета и шрифты
    layout.tsx       # Root layout с Redux Provider
    page.tsx         # Главная страница (адаптив)
  components/
    Header.tsx       # Шапка сайта
    DesignTool.tsx   # Контейнер Design Tool (только десктоп)
    DesignGrid.tsx   # Интерактивная сетка 6x6
    DesignPalette.tsx# Палитра плиток
    OrderPanel.tsx   # Панель заказа
    CartItem.tsx     # Строка в корзине
    OrderSummary.tsx # Subtotal / Shipping / Grand Total
    CheckoutForm.tsx # Форма оформления с валидацией
    TileIcon.tsx     # SVG-визуализация плитки
    Providers.tsx    # Redux Provider wrapper
  store/
    index.ts         # Redux store
    cartSlice.ts     # Корзина (items, qty, remove)
    gridSlice.ts     # Состояние сетки и выбранной плитки
  lib/
    tiles.ts         # Типы и данные плиток
    calculations.ts  # Чистые функции: subtotal / shipping / total
  hooks/
    redux.ts         # Типизированные useAppDispatch / useAppSelector
  __tests__/
    calculations.test.ts  # 9 unit-тестов для бизнес-логики расчётов
```

## Бизнес-логика

| Условие | Доставка |
|---|---|
| Subtotal ≤ $500 | $25.00 |
| Subtotal > $500 | Free |

**Grand Total** = Subtotal + Shipping

## Плитки (начальные данные)

| Плитка | Цена | Кол-во |
|---|---|---|
| Ocean Wave | $12.50 | 3 |
| Forest Fern | $8.00 | 2 |
| Terracotta Dot | $15.00 | 2 |
| Yellow Star | $10.00 | 1 |
