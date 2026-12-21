# APEX GEAR

A local educational full-stack e-commerce application for mountaineering and outdoor equipment.

**Author:** Bronislaw Petrenko  
**Project type:** Coursework project  
**Status:** Local educational demonstration  
**Payment processing:** Not implemented

---

## Overview

APEX GEAR is a small online store for browsing alpine equipment, managing a shopping basket, and placing orders.

The project was created to demonstrate the skills and knowledge gained during the first semester of the second year of study. One of the main design goals was to create a minimal, focused interface without the visual clutter often found in large online stores.

The application includes a JavaScript frontend, a REST API built with Node.js, and a PostgreSQL database. It does not use a frontend framework or a bundler.

---

## Features

- User registration and login
- JWT-based authentication
- Product catalogue with pagination
- Browsing products by category
- 11 product categories
- Shopping basket stored in PostgreSQL
- Adding products to the basket and changing quantities
- Order creation from the current basket
- Order and order-item records stored in PostgreSQL
- Basket cleared after a successful order
- Success notification displaying the created order ID
- Client-side navigation using URL hashes
- Server-side request validation and error handling

The catalogue currently contains approximately 500 products.

---

## Screenshots

### Registration

![Registration screen](screenshots/registration.png)

### Successful login

![Successful login screen](screenshots/login-success.png)

### Product categories

![Product categories](screenshots/categories.png)

### Product catalogue

![Product catalogue](screenshots/catalog.png)

### Empty basket

![Empty basket](screenshots/empty-basket.png)

### Basket with products

![Basket with products](screenshots/full-basket.png)

### Checkout

![Checkout](screenshots/checkout.png)

### Order placed

![Order placed successfully](screenshots/placed-order.png)

---

## Technology stack

### Frontend

- HTML
- CSS
- JavaScript
- Native DOM APIs
- `fetch` for API requests
- Hash-based routing using `location.hash`

### Backend

- Node.js 24.13.0
- Native Node.js `http` module
- REST API
- PostgreSQL
- `pg` for database access
- `bcrypt` for password hashing
- `jsonwebtoken` for JWT creation and verification
- `dotenv` for loading environment variables
- `yup` for request data validation

No frontend framework or bundler is used.

---

## Project structure

```text
.project/
├── screenshots/
│   ├── registration.png
│   ├── login.png
│   ├── categories.png
│   ├── products.png
│   ├── basket.png
│   └── successful-order.png
├── backend/
│   ├── routes/
│   │   ├── GET/
│   │   ├── POST/
│   │   ├── PATCH/
│   │   └── schemes/
│   └── database/
│       └── climbing_store.backup
│   ├── Hash/
│   ├── JsonWebToken/
│   ├── pagination/
│   ├── responces_for_client/
│   ├── server.js
│   └── utilits.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hashRouting/
│   │   └── pages/
│   ├── styles/
│   └── index.html
├── package.json
└── README.md
```

The backend separates HTTP method dispatch, route mappings, validation schemas, database access, authentication helpers, and response/error handling. The frontend contains API request helpers, reusable interface components, page modules, and hash-based routing.

---

## Database

The PostgreSQL database contains six tables:

| Table | Purpose |
| --- | --- |
| `users` | User accounts, password hashes, roles, and optional date of birth |
| `categories` | Product category names and identifiers |
| `products` | Product details, including name, brand, price, and category reference |
| `baskets` | Basket entries associated with users and products |
| `users_orders` | Orders created by users, including order ID and creation time |
| `orders_items` | Product entries associated with orders |

The schema uses foreign keys and database constraints. Related records are removed through cascading deletes where configured.

When an order is created, the application stores the order and its product entries in the database. After successful order creation, the user's basket is cleared and the frontend displays a success notification with the order ID.

### Demo database dump

A PostgreSQL custom-format dump is available at `database/climbing_store.backup`. It contains the database schema and demonstration data.

To restore it locally, create an empty database and run:

```powershell
createdb -h localhost -p 5432 -U YOUR_POSTGRES_USER climbing_store_demo
pg_restore -h localhost -p 5432 -U YOUR_POSTGRES_USER -d climbing_store_demo database/climbing_store.backup
```

---

## REST API

The backend supports the following HTTP methods:

- `GET`
- `POST`
- `PATCH`
- `OPTIONS`

The main API areas are:

| API area | Purpose |
| --- | --- |
| Products | Retrieve product catalogue data |
| Categories | Retrieve category data |
| Basket | Retrieve and update the user's basket |
| Registration | Create a user account |
| Login | Authenticate a user and issue a JWT |
| Orders | Create an order from the user's basket |

The complete route mappings are defined in:

- `backend/routes/GET/getMapping.js`
- `backend/routes/POST/postMapping.js`
- `backend/routes/PATCH/patchMapping.js`

All API responses are returned as JSON. The server dispatches requests by HTTP method and then by route. Unsupported methods return a method error; routes that are not mapped for a method return a not-found response.

---

## Authentication and validation

Users register with a login and password. The server validates submitted data, including minimum input lengths, and hashes passwords with `bcrypt` before storing them in PostgreSQL. Plain-text passwords are not stored.

After successful login, the backend issues a JWT signed with the `JWT_SECRET` environment variable. The frontend stores the token in `localStorage` and sends it to the backend with authenticated `fetch` requests.

Validation is performed primarily on the server. Request body size, submitted values, and authentication tokens are checked by the backend. Request validation schemas use `yup`.

---

## Local setup

### Requirements

- Node.js 24.13.0
- npm
- PostgreSQL
- Visual Studio Code with the Live Server extension, or another way to serve the frontend locally

### Install dependencies

From the project root:

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root. Do not commit this file or publish its secret values.

```env
SERVER_PORT=7654
DB_PORT=5432
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
JWT_SECRET=replace_with_a_long_random_secret
FRONTEND=http://127.0.0.1:5500
```

Set the database values to match your local PostgreSQL setup. The frontend origin must match the address and port used by Live Server.

### Start PostgreSQL

Make sure PostgreSQL is running and the configured database exists. The database schema and demonstration data must be loaded before starting the application.

### Start the backend

From the project root:

```bash
node backend/server.js
```

The backend listens on port `7654`.

### Start the frontend

Open `frontend/index.html` with Live Server. In the development setup described for this project, the frontend is served at:

```text
http://127.0.0.1:5500
```

The backend CORS configuration allows this local frontend origin.

---

## Project limitations

- This is a local coursework project, not a production e-commerce service.
- Payment processing is not implemented.
- Administrative workflows are not implemented.
- User profile settings are not implemented.
- Request rate limiting is not implemented.
- Automated tests and a linter are not currently included.
- The application is intended to demonstrate core frontend, backend, REST API, authentication, validation, and database skills.

---

## Author

**Bronislaw Petrenko**


