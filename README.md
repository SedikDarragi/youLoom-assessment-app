# YouBloom Assessment App

A React application built as an assessment project. The app will include a login page, a main list page with search, and a detail page using a public REST API.

## Tech stack

- React (JavaScript) + Vite
- React Router for page navigation
- Jest + React Testing Library for unit tests

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL printed by Vite (usually `http://localhost:5173`).

4. Run the unit tests:

   ```bash
   npm test
   ```

## Demo login

Use this phone number to log in:

```text
+254712345678
```

Other valid-format numbers will show an invalid-login message.

Login state is saved in `localStorage` under `youbloom:isLoggedIn`. Use the **Log out** button on the Main Page to clear it.

## API

Users are fetched from `https://jsonplaceholder.typicode.com/users`.

## Progress

- [x] Step 1: Project scaffold and clean baseline
- [x] Step 2: Pages and routing
- [x] Step 3: Login page with validation and mock login
- [x] Step 4: Auth state and protected routes
- [x] Step 5: API service layer
- [x] Step 6: Main page with list and search
- [x] Step 7: Detail page
- [x] Step 8: UI polish and responsiveness
- [x] Step 9: Unit tests
- [ ] Step 10: Documentation and submission
