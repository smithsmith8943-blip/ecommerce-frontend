# ShopEasy – E-Commerce Frontend

React frontend for the ShopEasy MERN e-commerce application.

- **Live site:** https://frontendshopeasy.netlify.app
- **Backend API:** https://ecommerce-backend-imoa.onrender.com
- **Backend repo:** https://github.com/smithsmith8943-blip/ecommerce-backend

> The backend runs on Render's free tier, so the first load can take up to a minute while the server wakes up.

## Features

- Product listing with search, category filter, price range, sorting and pagination
- Product detail pages
- Shopping cart saved in the browser (add, change quantity, remove, clear)
- Register, login and logout synced with the backend JWT flow
- Protected routes (Orders requires login)
- Checkout that creates an order through the API, and an order history page
- Personalized "Recommended for you" section from the recommendation API
- Contact form with validation
- Loading spinners, error messages and automatic logout when a token expires
- Responsive layout built with Bootstrap

## Tech Stack

React (Vite), React Router DOM, Axios, Redux Toolkit, React Redux, Bootstrap 5

## Pages

| Route | Page | Access |
|---|---|---|
| / | Home and product listing | Public |
| /products/:id | Product details | Public |
| /cart | Cart and checkout | Public (login needed to check out) |
| /orders | My orders | Logged in |
| /login, /register | Authentication | Public |
| /contact | Contact form | Public |

## Folder Structure

```
src/
├── api/          axiosInstance.js, getErrorMessage.js
├── components/   Navbar, Footer, ProductCard, CartItem, ProtectedRoute, Recommendations
├── pages/        Home, ProductDetail, Cart, Orders, Login, Register, Contact
├── redux/
│   ├── store.js
│   ├── slices/   auth, product, cart, order, recommendation
│   └── thunks/   authThunks, productThunks, orderThunks, recommendationThunks
├── App.jsx
└── main.jsx
```

## Getting Started

1. Clone the repo and install packages:
   ```
   git clone https://github.com/smithsmith8943-blip/ecommerce-frontend.git
   cd ecommerce-frontend
   npm install
   ```
2. Create a `.env` file in the project root:
   ```
   VITE_API_URL=https://ecommerce-backend-imoa.onrender.com/api
   ```
   Use `http://localhost:5000/api` to work against a local backend.
3. Start the dev server:
   ```
   npm run dev
   ```
4. Create a production build:
   ```
   npm run build
   ```

## How It Works

- **Axios instance:** one shared instance reads the API URL from `VITE_API_URL` and attaches the JWT as a Bearer token to every request.
- **Redux Toolkit:** global state for authentication, products, cart, orders and recommendations. Async calls live in thunks.
- **Auth flow:** login stores the token and user in `localStorage`. A 401 response on any request other than login clears the session and sends the user to the login page.
- **Cart:** kept in Redux and saved to `localStorage`. At checkout it is sent to the API as `{ items: [{ product, quantity }] }`, and the server calculates the total and checks stock.
- **Contact form:** validated on the client only, with no message sent to a server.

## Deployment

- Hosted on Netlify, deployed from this GitHub repo
- Build command: `npm run build`, publish directory: `dist`
- Environment variable `VITE_API_URL` is set in the Netlify dashboard
- `public/_redirects` makes page refreshes work on client-side routes

## Author

Smith Suresh – https://github.com/smithsmith8943-blip