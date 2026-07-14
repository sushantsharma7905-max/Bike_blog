# BikeBlog — Full Stack Setup

This project has two folders:

- **Frontend/** — React + Vite app (existing site + new Login/Register pages
  and new Motorcycles / Accessories sections with an "Add" form for
  reviews, features, and images).
- **Backend/** — Node.js + Express + MySQL API (auth, bikes, accessories,
  image uploads).

## 1. Database (MySQL)

1. Make sure MySQL is installed and running.
2. Create the database and tables:
   ```bash
   mysql -u root -p < Backend/schema.sql
   ```
   This creates a `bike_blog` database with `users`, `bikes`, and
   `accessories` tables.

## 2. Backend

```bash
cd Backend
npm install
cp .env.example .env
# edit .env: set DB_PASSWORD (and DB_USER/DB_NAME if different),
# and set JWT_SECRET to a long random string
npm run dev      # or: npm start
```

The API runs at `http://localhost:5000`. Uploaded images are served from
`http://localhost:5000/uploads/...`.

Endpoints:
| Method | Route                  | Auth required | Description                     |
|--------|-------------------------|---------------|----------------------------------|
| POST   | `/api/auth/register`    | No            | Create an account                |
| POST   | `/api/auth/login`       | No            | Login, returns JWT + user        |
| GET    | `/api/bikes`             | No            | List all motorcycles             |
| POST   | `/api/bikes`             | Yes           | Add a motorcycle (multipart form: `name`, `brand`, `review`, `features` (JSON string array), `images` (files)) |
| GET    | `/api/accessories`       | No            | List all accessories             |
| POST   | `/api/accessories`       | Yes           | Add an accessory (same fields as above) |

Send the JWT from login as `Authorization: Bearer <token>` on protected routes.

## 3. Frontend

```bash
cd Frontend
npm install
cp .env.example .env   # only needed if backend isn't on localhost:5000
npm run dev
```

Open `http://localhost:5173`.

## What's new

- **Navbar**: Login / Register buttons (or your name + Logout once signed in),
  and links to the new Motorcycles / Accessories pages.
- **/register** and **/login**: forms wired to the backend, store a JWT in
  `localStorage` on success.
- **/motorcycles**: browse motorcycles added by the community. Logged-in
  users see a "+ Add Your Bike" button that opens a form for name, brand,
  a written review, a dynamic list of features, and up to 5 images.
- **/accessories**: identical pattern for motorcycle accessories (helmets,
  jackets, gloves, luggage, etc).

Both pages call the shared `ListingSection` component, so they behave the
same way but post to `/api/bikes` and `/api/accessories` respectively.
