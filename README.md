# Task API

A simple RESTful Task API built with **Node.js**, **Express.js**, **TypeScript**, and **PostgreSQL**. It demonstrates the fundamental CRUD (Create, Read, Update, Delete) operations for managing tasks and includes interactive API documentation using **Swagger UI (OpenAPI 3.0)**.

The application runs with **Docker Compose**, which starts both the API server and PostgreSQL database. A fresh clone of this repository can be running with one command.

---

## Features

- Create a task
- Get all tasks
- Get a task by ID
- Update a task
- Delete a task
- Health check endpoint
- Persistent storage using PostgreSQL
- Dockerized development environment
- Automatic database initialization
- Seed example tasks when database is empty
- Interactive API documentation with Swagger UI

---

## Why PostgreSQL?

This project uses **PostgreSQL** because it is a powerful relational database system suitable for production applications. It provides reliable data persistence, structured data storage, and better scalability compared to lightweight local databases.

PostgreSQL runs inside Docker, meaning no manual database installation is required.

---

# Prerequisites

Before running this project, make sure you have:

- Docker Desktop installed

No local PostgreSQL installation is required.

---

# Installation & Running

Clone the repository:

```bash
git clone https://github.com/Francis054/to-do-api.git

cd to-do-api