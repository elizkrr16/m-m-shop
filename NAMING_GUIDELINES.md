# NAMING GUIDELINES

Эти правила применяются ко всему проекту M-M SHOP и описывают, как называть компоненты, хуки, файлы, константы и типы.

---

## 1. Компоненты

- React-компоненты именуются в **PascalCase**.
- Один файл — один главный компонент.
- Имя файла совпадает с именем компонента.
- Расширение: `.jsx`.

Примеры:

- `Home.jsx`
- `Catalog.jsx`
- `Product.jsx`
- `Cart.jsx`
- `Wishlist.jsx`
- `News.jsx`
- `Profile.jsx`
- `Admin.jsx`
- `AdminLogin.jsx`
- `Auth.jsx`
- `About.jsx`
- `Header.jsx`
- `Footer.jsx`
- `HeroSlider.jsx`
- `ProductCard.jsx`
- `ProductGrid.jsx`
- `LoadingSpinner.jsx`
- `PostsForm.jsx`

---

## 2. Хуки

- Пользовательские хуки именуются в **camelCase** и всегда начинаются с префикса `use`.
- Имя файла совпадает с именем хука.
- Расширение: `.js`.

Примеры:

- `useAuth.js`
- `useCart.js`
- `useProducts.js`
- `useUI.js`
- `usePosts.js`
- `usePostMutations.js`
- `usePostForm.js`
- `useAdminPosts.js`
- `useAppDispatch.js`
- `useAppSelector.js`

---

## 3. Утилиты и вспомогательные функции

- Функции-утилиты именуются в **camelCase**.
- Файл отражает назначение одной основной функции или группы близких функций.
- Расширение: `.js`.

Примеры:

- `utils/router.js` — функции для работы с путями/маршрутами.
- `utils/api.js` — общие обёртки вокруг HTTP-клиента.
- `formatPrice.js` (если понадобится форматирование цен).

---

## 4. Redux Toolkit (store)

- Слайсы: имя в **camelCase** + суффикс `Slice`, файл — `somethingSlice.js`.
- Thunks: `somethingThunks.js` или осмысленное имя (`productThunks.js`).
- Селекторы: `somethingSelectors.js` (plural, если несколько селекторов).

Примеры файлов:

- `authSlice.js`
- `cartSlice.js`
- `productsSlice.js`
- `uiSlice.js`
- `productThunks.js`
- `cartSelectors.js`
- `productSelectors.js`
- `store.js`

Названия actions и thunks — в camelCase:

- `loginSuccess`, `logout`, `addToCart`, `removeFromCart`,
- `fetchProducts`, `createProduct`, `updateProductThunk`, `deleteProductThunk`.

---

## 5. Константы

- Глобальные и конфигурационные константы именуются в **SCREAMING_SNAKE_CASE**.
- Константы группируются в файлах `data/constants.js` или профильных модулях.

Примеры:

- `PAGES`
- `API_BASE_URL`
- `DEFAULT_POSTS_LIMIT`
- `PRODUCTS_PER_PAGE`

---

## 6. Типы и модели (на будущее, если будет TypeScript)

- Типы и интерфейсы именуются в **PascalCase**.
- Для пропсов и структур данных используются суффиксы `Props`, `Data`, `Item` и т.п.

Примеры:

- `UserData`
- `ProductData`
- `CartItem`
- `PostData`
- `UserProps`
- `ProductCardProps`

Файлы с типами:

- `user.types.ts`
- `product.types.ts`
- `common.types.ts`

---

## 7. Имена файлов и структура

- Компоненты и страницы: **PascalCase** + `.jsx`.
  - Примеры: `Header.jsx`, `Home.jsx`, `Product.jsx`, `AdminLogin.jsx`.
- Хуки, утилиты, селекторы, thunks: **camelCase** + `.js`.
  - Примеры: `useProducts.js`, `productThunks.js`, `cartSelectors.js`, `router.js`, `api.js`.
- Не использовать kebab-case (`product-list.jsx`, `user-card.jsx`) для новых файлов.
- Не использовать неинформативные имена (`component1.jsx`, `temp.js`, `old-backup.jsx`).

---

## 8. Общие правила

- Имя файла и главного экспортируемого символа совпадают:  
  `Header.jsx` → `export default function Header() { ... }`.
- Сокращений и аббревиатур по возможности избегать, кроме общепринятых (`API`, `URL`, `ID`).
- При переименовании файлов использовать средства IDE (Rename / Refactor), чтобы автоматически обновлять импорты.
