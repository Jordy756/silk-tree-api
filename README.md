# silk-tree-api

A RESTful API built with **Express.js**, **Node.js 24** and **TypeScript**, following the **MVC architecture** pattern using **classes**.

## Tech Stack

- **Runtime**: Node.js >= 24
- **Framework**: Express.js 5
- **Language**: TypeScript 5
- **Architecture**: MVC (Model-View-Controller)

## Project Structure

```
src/
├── config/
│   └── Environment.ts       # Singleton config class for env variables
├── interfaces/
│   ├── IApiResponse.ts      # Generic API response interface
│   └── ITree.ts             # Tree interfaces & DTOs
├── models/
│   └── Tree.ts              # Tree model class
├── services/
│   └── TreeService.ts       # Business logic class
├── controllers/
│   └── TreeController.ts    # Request handler class
├── routes/
│   └── TreeRouter.ts        # Router class with route definitions
├── middlewares/
│   └── ErrorHandler.ts      # Error handling middleware class
├── app.ts                   # App class - Express setup
└── server.ts                # Server entry point
```

## Getting Started

### Prerequisites

- Node.js >= 24
- npm >= 10

### Installation

```bash
npm install
```

### Configuration

Copy the example environment file and adjust as needed:

```bash
cp .env.example .env
```

| Variable   | Default       | Description         |
|------------|---------------|---------------------|
| `PORT`     | `3000`        | HTTP server port    |
| `NODE_ENV` | `development` | Application environment |

### Running

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

## API Reference

Base URL: `/api/v1`

### Health Check

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | `/health`       | API health status    |

### Trees

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | `/trees`        | Get all trees        |
| GET    | `/trees/:id`    | Get a tree by ID     |
| POST   | `/trees`        | Create a new tree    |
| PUT    | `/trees/:id`    | Update a tree        |
| DELETE | `/trees/:id`    | Delete a tree        |

#### Tree Object

```json
{
  "id": "uuid",
  "name": "Silk Tree",
  "species": "Albizia julibrissin",
  "height": 12.5,
  "age": 10,
  "location": "Garden A",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

#### Create / Update Tree Body

```json
{
  "name": "Silk Tree",
  "species": "Albizia julibrissin",
  "height": 12.5,
  "age": 10,
  "location": "Garden A"
}
```

### Response Format

All endpoints return a consistent JSON response:

```json
{
  "success": true,
  "message": "Description of the result",
  "data": {}
}
```

On error:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Validation error detail"]
}
```
