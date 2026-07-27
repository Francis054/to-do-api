# Task API

A simple RESTful Task API built with **Node.js**, **Express.js**, **TypeScript**, and **SQLite**. It demonstrates the fundamental CRUD (Create, Read, Update, Delete) operations for managing tasks and includes interactive API documentation using **Swagger UI (OpenAPI 3.0)**.

## Features

- Create a task
- Get all tasks
- Get a task by ID
- Update a task
- Delete a task
- Health check endpoint
- Interactive API documentation with Swagger UI
- Persistent storage using SQLite

---

## Why SQLite?

This project uses **SQLite** because it is a lightweight, serverless database that stores all data in a single file. It requires zero database installation or configuration, making it ideal for small projects, learning, and local development. Unlike an in-memory data store, SQLite preserves data even after the server restarts.

---

## Prerequisites

Before running this project, make sure you have:

- Node.js (v18 or later recommended)
- npm

---

## Installation & Running

Clone the repository:

```bash
git clone https://github.com/Francis054/to-do-api.git
cd to-do-api
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The API will be available at:

```
http://localhost:3000
```

Swagger documentation:

```
http://localhost:3000/docs
```

---

## Database

The application uses a SQLite database stored in a file named:

```
tasks.db
```

The database file is **created automatically** when the application starts if it does not already exist. The application also creates the `tasks` table and seeds it with three example tasks when the database is empty.

The `tasks.db` file is usually added to `.gitignore`, allowing each cloned copy of the project to generate its own database automatically without any manual setup.

---

## API Endpoints

| Method | Endpoint | Description |
| :----- | :------- | :---------- |
| GET | `/` | Returns API information |
| GET | `/health` | Health check endpoint |
| GET | `/tasks` | Returns all tasks |
| GET | `/tasks/:id` | Returns a single task by ID |
| POST | `/tasks` | Creates a new task |
| PUT | `/tasks/:id` | Updates an existing task |
| DELETE | `/tasks/:id` | Deletes a task |

---

## Example Request

Create a new task:

```bash
curl -i -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-d "{\"title\":\"Learn Swagger\"}"
```

### Example Output

```http
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 49

{
  "id": 4,
  "title": "Learn Swagger",
  "done": false
}
```

---

## Swagger UI

Interactive API documentation is available at:

```
http://localhost:3000/docs
```

### Documentation UI

![Swagger UI](images/swagger-doc-ui.png)

---

## SQLite Database

### Database Browser

Add a screenshot of your database opened in **DB Browser for SQLite**.

Example:

```text
images/sqlite-db-browser.png
```

After taking the screenshot, replace this placeholder with:

```markdown
![SQLite Database](images/sqlite-db-browser.png)
```

---

## Example SQL Query

```sql
SELECT * FROM tasks WHERE done = 1;
```

**Result:**

This query returns all tasks whose `done` value is `1`, meaning all completed tasks.

---

## Project Structure

```text
to-do-api/
│
├── src/
├── images/
│   ├── swagger-doc-ui.png
│   └── sqlite-db-browser.png
├── tasks.db (created automatically)
├── openapi.json
├── package.json
├── tsconfig.json
├── README.md
```

---

## Technologies Used

- TypeScript
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Swagger UI Express
- OpenAPI 3.0

---

## Getting Started

A fresh clone of this repository requires **no manual database setup**.

Simply run:

```bash
npm install
npm run dev
```

The application will automatically:

- Create `tasks.db` if it does not exist.
- Create the `tasks` table.
- Seed the database with three example tasks.
- Start the API server.

You can immediately test the API by visiting:

```
GET http://localhost:3000/tasks
```

---

## Author

**Francis Dey**