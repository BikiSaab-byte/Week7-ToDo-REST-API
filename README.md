# Week 7 To-Do List REST API

REST API built with Node.js, Express, and MongoDB (Mongoose) for CSE 230.

## Requirements
- Node.js 18 or newer
- MongoDB Atlas account (free) or a local MongoDB

## Setup
1. Clone the repository and install packages:
   ```
   git clone <repository-link>
   cd week7-todo-api
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in:
   ```
   PORT=5000
   NODE_ENV=development
   MONGO_URI=<your MongoDB connection string>
   ```

## Database setup (MongoDB Atlas)
1. Create a free M0 cluster at mongodb.com/atlas.
2. Create a database user and note the username and password.
3. Under Network Access, add your IP address.
4. Click Connect > Drivers and copy the connection string.
5. Replace `<db_password>` with your password and add `/todo_api` after the host name.
6. Paste the final string into `MONGO_URI` in `.env`.

## Run
```
npm run dev
```
Expected output: `MongoDB connected` and `To-Do API running on http://localhost:5000`.

## Test
Open `api.http` in VS Code (REST Client extension) and click Send Request on each block.

## Endpoints
| Method | Endpoint | Success |
|---|---|---|
| POST | /api/tasks | 201 Created |
| GET | /api/tasks (optional ?completed=true) | 200 OK |
| GET | /api/tasks/:id | 200 OK / 404 |
| PUT / PATCH | /api/tasks/:id | 200 OK / 404 |
| DELETE | /api/tasks/:id | 200 OK / 404 |