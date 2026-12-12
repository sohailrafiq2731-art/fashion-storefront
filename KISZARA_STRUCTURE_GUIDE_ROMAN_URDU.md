# KISZARA --- Project Folder Structure Guide

Ye document KISZARA frontend project ke folders aur files ka purpose
samjhata hai.

> **Abhi ka focus:** Sirf Admin Panel. Customer Storefront par kaam baad
> mein hoga.
>
> **Zaroori baat:** Folder ya file ka mojood hona iska matlab nahi ke
> uska feature complete hai. Filhal kai files sirf empty placeholders
> hain jin par hum step-by-step kaam karenge.

------------------------------------------------------------------------

## 1. Project mein kaunsi technologies use hongi?

-   **React:** Website ka user interface banane ke liye.
-   **TypeScript:** Data, props, API responses aur Redux state ke types
    define karne ke liye.
-   **Vite:** Development server chalane aur project build karne ke
    liye.
-   **Tailwind CSS:** Website ki styling ke liye.
-   **React Router:** Pages ke darmiyan navigation ke liye.
-   **Redux Toolkit:** Shared application state manage karne ke liye.
-   **RTK Query:** Backend APIs se data mangwane aur server data manage
    karne ke liye.
-   **Framer Motion:** UI animations ke liye.
-   **Lucide React:** Icons ke liye.
-   **Zod / Yup:** Forms ke data ki validation ke liye, jahan zaroorat
    ho.

Hum `App.tsx` aur `App.css` use nahi karenge. `main.tsx` application ka
entry point hoga aur `index.css` global styling handle karegi.

------------------------------------------------------------------------

## 2. Complete folder structure

``` text
kiszara/
├── public/                         # Static files jo direct browser ko serve hoti hain
├── src/
│   ├── assets/                     # Images, logos, fonts aur media files
│   │
│   ├── components/
│   │   ├── common/                 # Aise reusable components jo mukhtalif jagah use hon
│   │   └── admin/                  # Sirf Admin Panel ke reusable components
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   └── Login.tsx           # Admin aur Customer dono ke liye aik hi login page
│   │   └── admin/
│   │       ├── Dashboard.tsx       # Admin ka overview
│   │       ├── Products.tsx        # Products ki list aur management
│   │       ├── AddProduct.tsx      # Product add/edit karne ka form
│   │       ├── Categories.tsx     # Categories manage karne ke liye
│   │       ├── Inventory.tsx      # Stock manage karne ke liye
│   │       ├── Orders.tsx         # Orders manage karne ke liye
│   │       ├── Customers.tsx      # Customer records dekhne ke liye
│   │       ├── Returns.tsx        # Returns aur refunds manage karne ke liye
│   │       ├── Coupons.tsx        # Discounts aur coupons manage karne ke liye
│   │       ├── Reviews.tsx        # Product reviews aur ratings ke liye
│   │       ├── StoreContent.tsx   # Store ka content manage karne ke liye
│   │       ├── Analytics.tsx      # Reports aur performance data ke liye
│   │       └── Settings.tsx       # Admin/store settings ke liye
│   │
│   ├── layouts/
│   │   └── admin/
│   │       └── AdminLayout.tsx     # Admin ka common layout: sidebar, navbar aur page area
│   │
│   ├── routes/
│   │   ├── index.tsx               # Main routes ki configuration
│   │   ├── admin.routes.tsx        # Admin Panel ke routes
│   │   └── ProtectedRoute.tsx      # Login aur role check karke protected pages kholta hai
│   │
│   ├── store/
│   │   ├── index.ts                # Redux store create aur export karta hai
│   │   ├── rootReducer.ts          # Tamam Redux reducers ko combine karta hai
│   │   └── slices/
│   │       └── authSlice.ts        # Login aur authentication ki client-side state
│   │
│   ├── services/
│   │   └── api/
│   │       ├── baseApi.ts          # RTK Query ki shared API configuration
│   │       ├── authApi.ts          # Login aur authentication API endpoints
│   │       └── adminApi.ts         # Admin se related API endpoints
│   │
│   ├── types/
│   │   ├── auth.types.ts           # User, role aur login ke TypeScript types
│   │   ├── admin.types.ts          # Admin se related types
│   │   ├── product.types.ts        # Product ke types
│   │   ├── category.types.ts       # Category ke types
│   │   └── api.types.ts            # Shared API request/response types
│   │
│   ├── hooks/
│   │   └── redux.ts                # Redux ke typed hooks
│   │
│   ├── utils/                      # Chhote reusable helper functions
│   ├── main.tsx                    # Application yahan se start hoti hai
│   └── index.css                   # Global CSS aur Tailwind import
│
├── .env                            # Local environment variables
├── package.json                    # Dependencies aur npm scripts
├── package-lock.json               # Installed dependencies ke exact versions
└── vite.config.ts                  # Vite aur Tailwind plugin ki configuration
```

------------------------------------------------------------------------

## 3. Har folder ka kaam

### `public/`

Aisi static files yahan rakhi jati hain jinhein JavaScript/TypeScript
mein import kiye baghair direct serve karna ho. Misal ke taur par
favicon.

### `src/assets/`

Website ki images, logos, illustrations, fonts aur doosri media files
yahan rakhenge jinhein components mein import karna ho.

### `src/components/common/`

Aise reusable UI components yahan rakhenge jo project ke mukhtalif pages
par use ho sakte hain. Misal: - Button - Input - Modal - Loader -
Confirmation dialog

### `src/components/admin/`

Sirf Admin Panel ke reusable components yahan honge. Misal: - Admin
Sidebar - Admin Navbar - Dashboard statistics card - Admin table - Admin
page header

Agar koi component multiple Admin pages par use ho raha hai to use yahan
rakhna behtar hai. Sirf aik page ke liye bana hua content aam tor par
usi page file mein rahega.

### `src/pages/auth/Login.tsx`

Admin aur Customer dono ke liye aik hi login page hoga. Backend login
response se account ka role milega. Abhi hum sirf Admin login flow
implement aur test karenge. Customer storefront ka flow baad mein
connect hoga.

### `src/pages/admin/`

Har file Admin Panel ka aik screen/page represent karti hai. Misal ke
taur par `Products.tsx` products ki list dikhayegi aur `Orders.tsx`
orders manage karegi. Repeated UI ko `components/admin/` mein rakhenge.

### `src/layouts/admin/AdminLayout.tsx`

Ye Admin Panel ka common frame hoga. Is mein Sidebar, Navbar aur page
content show hoga. Har admin page mein alag se Sidebar aur Navbar dobara
nahi banayenge.

### `src/routes/`

Website ki navigation yahan manage hogi: - `index.tsx` main route entry
hogi. - `admin.routes.tsx` Admin pages ke paths define karegi. -
`ProtectedRoute.tsx` check karegi ke user login hai aur uska role
required hai ya nahi.

### `src/store/`

Yahan Redux Toolkit ka setup hoga: - `index.ts` Redux store create
karegi. - `rootReducer.ts` mukhtalif reducers ko combine karegi. -
`slices/authSlice.ts` login state, current user aur authentication se
related client-side state manage karegi.

RTK Query se milne wala server data baghair zaroorat normal Redux slices
mein copy nahi karna. RTK Query apna API data aur cache khud manage
karti hai.

### `src/services/api/`

Backend ke sath communication yahan hogi: - `baseApi.ts` common RTK
Query configuration rakhegi, jaise API base URL aur common headers. -
`authApi.ts` login/authentication endpoints rakhegi. - `adminApi.ts`
Admin Panel ke endpoints rakhegi.

API ke exact URLs, request fields aur response format backend developer
ke sath confirm karenge. Apni taraf se endpoint names assume nahi
karenge.

### `src/types/`

Project ke shared TypeScript types aur interfaces yahan define honge: -
`auth.types.ts`: User, role, login request aur login response. -
`admin.types.ts`: Admin se related data. - `product.types.ts`: Product
fields aur product form data. - `category.types.ts`: Category fields. -
`api.types.ts`: Common API response aur error formats.

Aik hi shared type ko mukhtalif files mein baar baar define nahi karna.

### `src/hooks/redux.ts`

Ye typed Redux hooks export karegi, taake components mein Redux state
aur dispatch sahi TypeScript types ke sath use hon.

### `src/utils/`

Chhote reusable helper functions yahan rakhenge. Misal: - Currency
format karna. - Date format karna. - String ko safely handle karna.

React pages ya API endpoints is folder mein nahi rakhenge.

### `src/main.tsx`

React application yahan se start hoti hai. Yahin Redux Provider aur
React Router connect honge. Humein `App.tsx` wrapper ki zaroorat nahi.

### `src/index.css`

Global styles aur Tailwind CSS import yahan hoga. Component ki aam
styling Tailwind classes se karenge; `App.css` nahi banayenge.

### `.env`

Backend API base URL jaisi environment configuration yahan rakhenge.
Passwords, private keys ya secret credentials frontend `.env` mein nahi
rakhne, kyun ke Vite frontend ke exposed variables browser users dekh
sakte hain.

------------------------------------------------------------------------

## 4. Application ka flow kaise chalega?

### Application start hone ka flow

``` text
User browser mein website open karta hai
                 |
                 v
              main.tsx
                 |
          +------+------+
          |             |
     Redux Provider  React Router
                        |
                        v
                 routes/index.tsx
                        |
                +-------+-------+
                |               |
              /login          /admin/*
                |               |
             Login.tsx     ProtectedRoute
                                |
                           Admin routes
                                |
                           AdminLayout
                                |
                         Selected Admin page
```

### Admin login ka flow

``` text
Login.tsx
    |
    v
authApi.ts
    |
    v
Backend login endpoint
    |
    v
Backend user data aur role return karta hai
    |
    v
authSlice.ts authentication state update karti hai
    |
    v
ProtectedRoute login aur role check karti hai
    |
    v
Admin ko Admin Panel access milta hai
```

Ye frontend ka planned flow hai. Backend response ke exact fields, token
handling aur role values backend developer ke sath confirm karne ke baad
implement karenge.

### Products load hone ka flow

``` text
Products.tsx
    |
    v
adminApi.ts
    |
    v
baseApi.ts
    |
    v
Backend products endpoint
    |
    v
RTK Query request state aur cache manage karti hai
    |
    v
Products.tsx result screen par show karti hai
```

------------------------------------------------------------------------

## 5. Development ke important rules

1.  Filhal sirf Admin Panel par kaam karna hai.
2.  Admin aur Customer ke liye aik hi shared Login page hoga.
3.  `App.tsx` aur `App.css` create nahi karni.
4.  Global styling `index.css` mein hogi.
5.  Shared TypeScript types `src/types/` mein honge.
6.  Admin-only reusable components `src/components/admin/` mein honge.
7.  Admin screens `src/pages/admin/` mein hongi.
8.  API calls `src/services/api/` mein rakhenge; har page mein API logic
    alag alag nahi likhenge.
9.  Redux Toolkit shared client state ke liye aur RTK Query
    backend/server data ke liye use hogi.
10. Backend developer se API endpoints aur response formats confirm
    karenge.
11. Frontend code ya Vite ke exposed environment variables mein secret
    credentials nahi rakhne.
12. Aik waqt mein aik module build aur test karenge.

------------------------------------------------------------------------

## 6. Abhi project ki current status

Tumhare terminal ke `find src -maxdepth 4 -type f | sort` output ke
mutabiq folder aur files create ho chuki hain.

Ye files abhi placeholders hain aur in mein implementation karni baqi
hai: - Login page - Admin pages - Admin layout - Routes aur protected
route - Redux store aur authentication slice - RTK Query API files -
Shared TypeScript types - Typed Redux hooks

`src/assets/` mein Vite starter assets bhi mojood hain: `react.svg`,
`vite.svg` aur `hero.png`. Jo assets use nahi honge unhein baad mein
imports check karne ke baad remove kar sakte hain.

### Agla implementation order

1.  `vite.config.ts`, `src/main.tsx` aur `src/index.css` verify aur
    configure karna.
2.  Redux store setup karna.
3.  Routes aur protected route implement karna.
4.  Shared Login page banana.
5.  Admin Layout banana.
6.  Admin ke tamam modules step-by-step implement karna.
7.  Backend APIs connect karke testing karna.

**Yaad rakho:** Folder structure project ka naqsha hai. Features tab
complete honge jab un files mein code likh kar functionality test kar
lenge.
