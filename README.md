# Full-Stack Task Manager

A simple full-stack task management application built using Next.js, TypeScript, Node.js, Express.js and PostgreSQL.

## Features

- Create new tasks
- View all tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Persistent PostgreSQL database storage
- Loading states and error handling
- Responsive user interface

## Tech Stack

**Frontend**
- Next.js
- TypeScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- PostgreSQL
- node-postgres (pg)

**Development Tools**
- Postman
- pgAdmin
- Git and GitHub

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Getting Started

### Database Setup

1. Install PostgreSQL.
2. Create a database named `task_manager`.
3. Execute the SQL commands in `backend/schema.sql`.

### Backend Setup

1. Navigate to the backend folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Configure your PostgreSQL credentials.
5. Run `npm run dev`.

The backend runs at http://localhost:5000.

### Frontend Setup

1. Navigate to the frontend folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Run `npm run dev`.

The frontend runs at http://localhost:3000.

## Learning Objectives

This project was developed to understand full-stack application development, REST API creation, CRUD operations, PostgreSQL database integration and frontend-backend communication.