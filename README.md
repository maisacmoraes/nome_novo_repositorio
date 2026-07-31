# Commerce API

A RESTful API for managing products and orders. The application provides JWT-based authentication, product registration and listing, and order creation and retrieval linked to users.

## About

A back-end API built with **Node.js** and **TypeScript**, following the MSC (Model-Service-Controller) layered architecture. It uses **MySQL** as the relational database, **Sequelize** as the ORM, and **JWT** for authentication. The entire development and production environment is containerized with **Docker**.

## Features

- **Authentication**: login with `username` and `password`, returning a JWT token.
- **Products**:
  - List all registered products.
  - Create a new product with validation of required fields, types, and minimum lengths.
- **Orders**:
  - List all orders with their associated product IDs.
  - Create a new order linking a user to a list of products (JWT-protected route).

## Technologies

| Category         | Technology                          |
| ---------------- | ----------------------------------- |
| Runtime          | Node.js >= 16                       |
| Language         | TypeScript 4.4                      |
| Web Framework    | Express 4.17                        |
| ORM              | Sequelize 6                         |
| Database         | MySQL 8.0                           |
| Authentication   | JSON Web Token (jsonwebtoken)       |
| Password Hash    | bcryptjs                            |
| Input Validation | Joi 17                              |
| Containerization | Docker + Docker Compose             |
| Testing          | Jest, Mocha, Chai, Supertest        |
| Linting          | ESLint (Airbnb + TypeScript config) |

## Architecture

The application follows the **MSC (Model-Service-Controller)** pattern with a clear separation of concerns:

```
Request → Route → Middleware(s) → Controller → Service → Model → Database
                                                                      ↓
Response ←────────────────────────────────────────────────────────────
```

- **Routes**: define endpoints and apply the required middlewares.
- **Middlewares**: validate the JWT token and user inputs before reaching the controller.
- **Controllers**: receive the request, delegate logic to the service, and format the HTTP response.
- **Services**: contain business rules and return `ServiceResponse<T>` objects.
- **Models**: map database entities via Sequelize.
- **Utils**: `mapStatusHTTP` converts semantic service statuses to HTTP codes; `jwt.util` centralizes `sign` and `verify`.

## Folder Structure

```
src/
├── app.ts                  # Express configuration
├── server.ts               # Server entry point
├── controllers/            # HTTP in/out layer
│   ├── login.controller.ts
│   ├── product.controller.ts
│   └── order.controller.ts
├── services/               # Business logic
│   ├── login.service.ts
│   ├── product.service.ts
│   └── order.service.ts
├── database/
│   ├── config/database.ts  # Sequelize connection config
│   ├── migrations/         # Table creation scripts
│   ├── models/             # ORM entity mappings
│   └── seeders/            # Initial seed data
├── middlewares/            # JWT and input validation
├── routes/                 # Route definitions
├── types/                  # TypeScript types and interfaces
└── utils/                  # Helpers (JWT, status mapping)
```

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) >= 20
- [Docker Compose](https://docs.docker.com/compose/install/) >= 1.29

> To run without Docker: Node.js >= 16 and access to a MySQL instance.

## Installation

```bash
git clone https://github.com/maisa-moraes/sd-027-a-project-trybesmith.git
cd sd-027-a-project-trybesmith
```

## Running the Application

### With Docker (recommended)

Starts the API (port `3001`) and MySQL database (port `3306`):

```bash
docker-compose up -d
```

Then run migrations and seeders inside the container:

```bash
docker exec -it trybesmith_api npm run db:reset
```

The API will be available at `http://localhost:3001`.

### Without Docker

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables (see the [Environment Variables](#environment-variables) section).

3. Run migrations and seeders:

```bash
npm run db:reset
```

4. Start the server in development mode:

```bash
npm run dev
```

## Available Scripts

| Script             | Description                                                   |
| ------------------ | ------------------------------------------------------------- |
| `npm start`        | Starts the production server via `ts-node`                    |
| `npm run dev`      | Starts the server in watch mode with `nodemon`                |
| `npm run build`    | Compiles TypeScript to JavaScript                             |
| `npm test`         | Runs the test suite with Jest                                 |
| `npm run lint`     | Lints the codebase with ESLint                                |
| `npm run db:reset` | Recompiles, recreates the database, runs migrations and seeds |

## Environment Variables

| Variable      | Default      | Description                       |
| ------------- | ------------ | --------------------------------- |
| `DB_USER`     | `root`       | Database user                     |
| `DB_PASSWORD` | `password`   | Database password                 |
| `DB_HOST`     | `localhost`  | Database host                     |
| `DB_PORT`     | `3306`       | Database port                     |
| `DB_NAME`     | `Trybesmith` | Database name                     |
| `JWT_SECRET`  | `secret`     | Secret key for signing JWT tokens |

> In production, replace default values with secure ones.

## API

### Authentication

#### `POST /login`

Authenticates a user and returns a JWT token.

**Body:**

```json
{
  "username": "Hagar",
  "password": "terrível"
}
```

**Response (200):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Products

#### `GET /products`

Returns all registered products.

**Response (200):**

```json
[{ "id": 1, "name": "Long Sword", "price": "30 gold coins", "orderId": 1 }]
```

#### `POST /products`

Creates a new product. `name` and `price` must be strings with at least 3 characters; `orderId` is required.

**Body:**

```json
{
  "name": "Thor's Hammer",
  "price": "30 gold coins",
  "orderId": 1
}
```

**Response (201):**

```json
{
  "id": 4,
  "name": "Thor's Hammer",
  "price": "30 gold coins",
  "orderId": 1
}
```

---

### Orders

#### `GET /orders`

Returns all orders with their associated product IDs.

**Response (200):**

```json
[{ "id": 1, "userId": 1, "productIds": [1, 2] }]
```

#### `POST /orders`

Creates a new order. Requires a JWT token in the `Authorization` header.

**Header:**

```
Authorization: <token>
```

**Body:**

```json
{
  "userId": 1,
  "productIds": [1, 2]
}
```

**Response (201):**

```json
{
  "userId": 1,
  "productIds": [1, 2]
}
```

---

### Response Codes

| Status | Meaning                                         |
| ------ | ----------------------------------------------- |
| `200`  | Success                                         |
| `201`  | Resource created successfully                   |
| `400`  | Invalid request data                            |
| `401`  | Unauthorized (token missing or invalid)         |
| `404`  | Resource not found                              |
| `422`  | Unprocessable entity (incorrect type or length) |

## Tests

The test suite covers the main API flows (product creation, listing, login, order creation, and validations):

```bash
npm test
```

> Tests use **Jest** as the runner, **Supertest** for HTTP requests, and **Sinon** for stubbing.

## Database

The database has three main tables:

- **users**: `id`, `username`, `vocation`, `level`, `password` (bcrypt hash)
- **products**: `id`, `name`, `price`, `order_id`
- **orders**: `id`, `user_id`

The seeders populate the database with three initial users for development and testing purposes.

## Future Improvements

- Implement JWT refresh token and expiration.
- Add pagination to listing endpoints.
- Expand validations with richer business rules.
- Create interactive documentation with Swagger/OpenAPI.
- Add unit test coverage per layer.

## License

ISC
