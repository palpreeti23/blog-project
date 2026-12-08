# Blog

A full-stack blogging platform: write posts with a rich-text editor, browse by
category, search, comment and react to posts.

| Part     | Stack                                                                     |
| -------- | ------------------------------------------------------------------------- |
| `client` | React 19, Vite, Redux Toolkit, React Router, Tailwind CSS, TinyMCE        |
| `server` | Node.js, Express 5, MongoDB with Mongoose, JWT auth (httpOnly cookie), Cloudinary |

## Project structure

```
blogProject/
├── client/                 React frontend
│   ├── public/             favicon, Netlify redirects
│   └── src/
│       ├── assets/         images
│       ├── components/     UI components
│       ├── pages/          Route pages
│       ├── hooks/          React hooks (useCategories)
│       ├── services/       API calls (auth, posts, categories, comments, likes, images)
│       ├── lib/api.js      fetch wrapper (cookies, JSON, errors)
│       └── store/          Redux slices
└── server/                 Express API
    └── src/
        ├── config/         env, MongoDB and Cloudinary setup
        ├── models/         Mongoose models: User, Post, Comment, Like, Image
        ├── controllers/    Request handlers, one file per resource
        ├── routes/         URL → middleware → controller
        ├── middleware/     auth, uploads, rate limiting, errors
        ├── services/       Cloudinary image storage
        └── seed/           Demo content (npm run seed)
```

## Getting started

Requirements: Node.js 20.11+, a MongoDB database (local or
[MongoDB Atlas](https://www.mongodb.com/atlas)) and a free
[Cloudinary](https://cloudinary.com) account.

```bash
# 1. API
cd server
npm install
cp .env.example .env        # then fill in MONGODB_URI and the CLOUDINARY_* values
npm run seed                # optional: 10 demo posts with cover photos
npm run dev                 # http://localhost:4000/api

# 2. Client (in a second terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

Open http://localhost:5173. In development Vite forwards `/api` requests to the
API, so no CORS setup is needed.

### Demo content

The API adds the eight default categories (Technology, Travel, Music, Health,
Design, Lifestyle, Business, Food) on startup if they are missing. They live in
the `categories` collection; edit `server/src/seed/categories.js` to change the
defaults. A post must use one of these categories.

`npm run seed` (in `server/`) creates two demo accounts and 10 posts across all
categories, with cover photos uploaded to your Cloudinary account, plus a few
comments and likes. Log in as `maya@demo.blog` with password `demo-password`
(or the `SEED_PASSWORD` you set) to edit them. `npm run seed:reset` removes the
demo content and creates it again. Running `npm run seed` twice does not
duplicate anything.

### Server environment (`server/.env`)

| Variable                                   | Description                                                   |
| ------------------------------------------ | ------------------------------------------------------------- |
| `PORT`                                     | API port (default `4000`)                                     |
| `MONGODB_URI`                              | MongoDB connection string                                     |
| `JWT_SECRET`                               | Long random string used to sign login tokens                  |
| `JWT_EXPIRES_IN`                           | Login lifetime (default `7d`)                                 |
| `CLOUDINARY_CLOUD_NAME` / `_API_KEY` / `_API_SECRET` | Cloudinary credentials for image uploads            |
| `CLOUDINARY_FOLDER`                        | Media library folder (default `blog`)                         |
| `CLIENT_URL`                               | Frontend origin(s), only if the client is on another domain   |
| `COOKIE_SAMESITE`                          | `lax` (same domain) or `none` (different domains, HTTPS)      |
| `SERVE_CLIENT`                             | `true` to serve `client/dist` from the API in production      |

### Client environment (`client/.env`, optional; see `client/.env.example`)

`VITE_API_URL`: the API's URL when it is deployed on a different domain
(for example `https://api.example.com/api`). Defaults to `/api`.

## API

All endpoints are under `/api`. 🔒 = requires login.

| Method | Endpoint                        | Description                                  |
| ------ | ------------------------------- | -------------------------------------------- |
| POST   | `/auth/signup`                  | Create an account and log in                 |
| POST   | `/auth/login`                   | Log in                                       |
| GET    | `/auth/me` 🔒                   | Current user                                 |
| POST   | `/auth/logout`                  | Log out                                      |
| GET    | `/categories`                   | List categories with their published post counts |
| GET    | `/categories/:slug`             | Get a category                               |
| GET    | `/posts?status=&category=&userId=` | List posts, newest first                  |
| GET    | `/posts/:idOrSlug`              | Get a post                                   |
| POST   | `/posts` 🔒                     | Create a post                                |
| PATCH  | `/posts/:id` 🔒                 | Update your post                             |
| DELETE | `/posts/:id` 🔒                 | Delete your post (with its comments, reactions and image) |
| GET    | `/comments?postId=`             | List a post's comments                       |
| POST   | `/comments` 🔒                  | Add a comment                                |
| DELETE | `/comments/:id` 🔒              | Delete your comment                          |
| POST   | `/likes/toggle` 🔒              | Like / dislike / undo                        |
| GET    | `/likes/count?postId=&type=`    | Count likes or dislikes                      |
| GET    | `/likes/me?postId=` 🔒          | Your reaction to a post                      |
| POST   | `/files` 🔒                     | Upload an image (multipart field `file`, max 5 MB) |
| GET    | `/files/:id/view`               | Redirects to the image on Cloudinary         |
| DELETE | `/files/:id` 🔒                 | Delete your image                            |

## Production

Single server: build the client, then let the API serve it.

```bash
cd client && npm run build    # builds client/dist
cd ../server && SERVE_CLIENT=true NODE_ENV=production npm start
```

### API on Render

The repository has a Render Blueprint (`render.yaml` at the repo root).

1. In MongoDB Atlas, open **Network Access** and allow `0.0.0.0/0`. Render's
   free plan has no fixed IP address, so Atlas must accept any address (the
   database is still protected by its username and password).
2. In Render, choose **New > Blueprint** and pick this repository.
3. Fill in `MONGODB_URI`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and
   `CLOUDINARY_API_SECRET` when asked. `JWT_SECRET` is generated for you.
4. Deploy. The API is at `https://<service>.onrender.com/api`; check
   `https://<service>.onrender.com/api/health`.

On the free plan the service sleeps after 15 minutes without traffic, and the
first request after that takes about a minute.

### Client on Netlify with the API on Render

Let Netlify forward `/api` to Render, so the browser sees one site and the
login cookie keeps working in every browser (Safari blocks cookies sent
between two different sites). In `client/public/_redirects`, put the proxy
rule above the existing line:

```
/api/*  https://<service>.onrender.com/api/:splat  200
/*      /index.html  200
```

Leave `VITE_API_URL` unset, and keep `COOKIE_SAMESITE=lax` on the server.

If the client must call the API directly on another domain instead, set
`VITE_API_URL` on the client, and `CLIENT_URL` and `COOKIE_SAMESITE=none` on
the server; logins will then not persist in Safari.
