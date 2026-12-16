# YouBloom Assessment App

A small React single-page app built for the YouBloom assessment. It includes a mock phone-number login, a searchable user list fetched from a public REST API, and a user detail page.

## Tech stack

- React 19 (JavaScript) + Vite
- React Router 7 for client-side routing
- React Hooks + Context API for authentication state
- JSONPlaceholder REST API for user data
- Jest + React Testing Library for unit tests
- Custom CSS with design tokens and responsive layout

## Setup

Prerequisites: Node.js 20.19+ (Node 22+ recommended) and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually:

```text
http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` |
| `npm test` | Runs Jest + React Testing Library tests |

## Demo login

Use this phone number:

```text
+254712345678
```

Behavior:

- Empty input shows a required-field error.
- Wrong-format input shows a country-code/format error.
- Correct-format numbers other than the demo number show an invalid-login error.
- A successful login redirects to the originally requested page, or to `/` if there was none.

Auth state is saved in `localStorage` under `youbloom:isLoggedIn`. Use the **Log out** button in the header to clear it.

> This is mock authentication for a demo only. It is not production-grade security.

## Routes

| Route | Page | Access |
|---|---|---|
| `/login` | Login page | Public |
| `/` | User list with search | Protected |
| `/users/:id` | User detail page | Protected |
| `*` | Not-found page | Public |

Unauthenticated users visiting a protected route are redirected to `/login`. After login, they are returned to the page they originally requested.

## API

Data is fetched from:

```text
https://jsonplaceholder.typicode.com
```

The service layer lives in `src/services/api.js`:

| Function | Request |
|---|---|
| `getUsers(signal)` | `GET /users` |
| `getUserById(id, signal)` | `GET /users/:id` |

The shared `request()` helper handles:

- building the URL from `BASE_URL`
- checking `response.ok`
- attaching `status` to thrown errors
- parsing JSON with `response.json()`

A `404` is treated separately from unexpected errors so the Detail Page can show a friendly “User not found” state.

## Project structure

```text
src/
  components/
    AppHeader.jsx       # shared header with brand and logout
    PageShell.jsx       # shared page/card layout
    ProtectedRoute.jsx  # auth gate for private routes
    SearchBar.jsx       # controlled search input
    UserCard.jsx        # clickable list item
  context/
    authContext.js      # context object
    AuthContext.jsx     # provider with auth state and localStorage
    useAuth.js          # safe custom hook for consumers
  pages/
    LoginPage.jsx
    MainPage.jsx
    DetailPage.jsx
  services/
    api.js              # JSONPlaceholder fetch functions
    auth.js             # mock login logic
  test/
    setup.js            # jest-dom matchers + TextEncoder polyfill
    styleMock.js        # CSS import mock for Jest
  utils/
    validatePhone.js    # pure phone validation function
  App.jsx               # routes
  main.jsx              # app entry point
  index.css             # global styles and design tokens
```

## Testing

Run:

```bash
npm test
```

Current coverage:

- `validatePhone` — required, format, and valid-number cases
- `LoginPage` — validation error, mock login + redirect, and invalid-login error

Result: **2 suites, 6 tests passing**.

## Final verification checklist

- [x] React + JavaScript with functional components
- [x] React Hooks and Context API for state
- [x] Data fetched from a public REST API
- [x] Responsive, clean custom CSS UI
- [x] Login page with phone validation and mock login
- [x] Main page with API list and dynamic search
- [x] Detail page with back navigation
- [x] Loading, error, empty, and not-found states
- [x] Modular `components` / `pages` / `services` / `context` / `utils` structure
- [x] `localStorage` login persistence (optional requirement)
- [x] Jest + React Testing Library tests
- [x] README with setup instructions

## Deployment note

The app uses `BrowserRouter`. On static hosts, configure a rewrite so unknown paths such as `/login` and `/users/1` serve `index.html`.

## GitHub repository

```text
https://github.com/SedikDarragi/youLoom-assessment-app.git
```
