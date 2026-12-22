# L5. Online Product Management System

- **Name:** Jagan Mathala
- **Roll No.:** 24KD5A0705
- **Live app:** https://online-product-management-system.vercel.app

A React dashboard to add, update, delete, search and display products. It uses the
[DummyJSON Products API](https://dummyjson.com/products), `useState`, `useEffect` and `useReducer`.

## Features

- Shows every product with its image, description, category, price in rupees, rating and stock
- Add and edit products in a form with validation, and delete them after a confirmation
- Search by name as you type, filter by category or stock, sort by name or price
- Switch between grid and table view
- Dashboard totals: products, categories, inventory value and low-stock products
- Loading skeletons, error messages with a retry button, empty states and toast messages
- Changes stay after a refresh
- Works on phone, tablet and desktop

**Built with:** React, Vite, Lucide React icons and plain CSS

## Run the project

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/jaganmathala11-debug/online-product-management-system.git
cd online-product-management-system
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

## Project structure

```
src/
  App.jsx               Main component: state, effects and event handlers
  App.css               All styles
  constants.js          Student details and settings
  components/           Navbar, Sidebar, DashboardStats, ProductList, ProductForm, ...
  reducers/             productReducer.js
  services/             productApi.js (all API requests)
  utils/                Price formatting, filtering and Local Storage helpers
```

## Where each hook is used

| Hook | File | Purpose |
| --- | --- | --- |
| `useReducer` | `src/App.jsx`, `src/reducers/productReducer.js` | Holds the products plus the loading and error state |
| `useEffect` | `src/App.jsx` | Loads products on mount, saves them to Local Storage, returns to page 1 when filters change |
| `useEffect` | `src/components/Modal.jsx`, `Toast.jsx` | Opens the dialog, and hides the toast after 4 seconds |
| `useState` | `src/App.jsx` | Search, filters, sorting, view, page, open modal, toast |
| `useState` | `src/components/ProductForm.jsx` | Form fields and validation errors |

## Reducer actions

`FETCH_PRODUCTS`, `ADD_PRODUCT`, `UPDATE_PRODUCT`, `DELETE_PRODUCT`, `SET_LOADING`, `SET_ERROR`

## Prices in Indian rupees

DummyJSON prices are in US dollars. `src/services/productApi.js` converts them to whole rupees
when they are loaded, using `RUPEES_PER_DOLLAR` (92.8) from `src/constants.js`. Prices you type
in the form are already in rupees.

## API requests

| Action | Request |
| --- | --- |
| Load | `GET /products?limit=0` |
| Add | `POST /products/add` |
| Update | `PUT /products/:id` |
| Delete | `DELETE /products/:id` |

DummyJSON only pretends to save changes, so the app keeps the real list in the reducer and
Local Storage. On the next visit it loads the saved list instead of calling the API.
**Reset products** in the sidebar loads the original list again.

Products you add yourself do not exist on DummyJSON, and it answers 404 for them. The app
therefore edits and deletes those locally, without a PUT or DELETE request.

If a request fails, nothing is changed: the modal stays open with an error so you can try again.
