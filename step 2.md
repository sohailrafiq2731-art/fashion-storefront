**Step 2: RTK Query Setup** mein humne KISZARA frontend aur backend ke darmiyan API communication ka system banaya hai.

Simple words mein: **Frontend backend se data kaise mangwayega, data kaise bhejega aur API responses kaise manage karega — ye setup kiya hai.**

### 1. RTK Query kya hai?

RTK Query, Redux Toolkit ka feature hai jo API requests manage karta hai.

Example:
- Admin Dashboard ka data backend se lena.
- Products ki list backend se lena.
- New product backend ko bhejna.
- Orders aur customers ka data fetch karna.

Iske liye humein har baar manually `fetch()` ya `axios` likhne ki zaroorat nahi hoti.

### 2. Humne kaunsi files banayi?

**1. `src/services/api/baseApi.ts`**

Ye hamari main API configuration file hai.

Ismein humne:
- `createApi` use kiya.
- `fetchBaseQuery` configure kiya.
- Backend ka base URL set kiya.
- JWT token ko Authorization header mein bhejne ka system banaya.
- API caching ke liye `tagTypes` define kiye.

Example:

```ts
Authorization: `Bearer ${token}`
```

Iska matlab: agar user login hai, toh API request ke saath uska authentication token bhi jayega.

**2. `src/services/api/authApi.ts`**

Is file mein Login API banayi.

```ts
login: builder.mutation({
  query: (credentials) => ({
    url: "/auth/login",
    method: "POST",
    body: credentials,
  }),
})
```

Iska matlab:
- Backend endpoint: `/auth/login`
- Method: `POST`
- Data: Email aur Password

`mutation` ka use tab hota hai jab hum backend ko data bhejte ya modify karte hain.

**3. `src/services/api/adminApi.ts`**

Is file mein Admin APIs define ki hain.

Abhi humne do APIs configure ki hain:

| API | Kaam |
|---|---|
| `getDashboard` | Dashboard ka data lena |
| `getUsers` | Users ki list lena |

In dono mein `builder.query` use kiya hai.

`query` ka use backend se data receive karne ke liye hota hai.

### 3. Redux Store ke saath connection

Humne `src/store/rootReducer.ts` mein API reducer add kiya:

```ts
[baseApi.reducerPath]: baseApi.reducer
```

Aur `src/store/index.ts` mein API middleware add kiya:

```ts
middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat(baseApi.middleware)
```

Iska faida ye hai ke Redux Store ab RTK Query ki API requests aur caching manage kar sakta hai.

### 4. Query aur Mutation mein difference

| Query | Mutation |
|---|---|
| Data receive karna | Data send/modify karna |
| Products fetch | Product create |
| Dashboard fetch | Login |
| Users fetch | Product update |

### 5. Kya ye APIs abhi chal rahi hain?

**Nahi, abhi humne APIs configure ki hain.**

Actual backend requests tab hongi jab hum components mein generated hooks use karenge.

Example:

```tsx
const { data, isLoading, error } = useGetDashboardQuery();
```

Ye Dashboard API ko call karega aur response manage karega.

---

### Step 2 ka result

Ab hamare paas:

1. Central API configuration.
2. Backend URL configuration.
3. JWT token automatically attach karne ka system.
4. Login API.
5. Dashboard API.
6. Users API.
7. Redux Store ke saath RTK Query integration.

**Yaad rakho:** `baseApi.ts` foundation hai, `authApi.ts` aur `adminApi.ts` us foundation par banayi gayi API definitions hain.

Abhi humne API communication ka infrastructure banaya hai; complete backend integration aur testing baqi hai.