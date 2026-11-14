# Mini Task Tracker

A full-stack MERN application for creating, managing, updating, filtering, and deleting tasks. Built as part of the MERN Stack Developer technical assignment.

## Features

- Create tasks with a title, description, status, and priority.
- View all tasks with their details.
- Update task information and status.
- Delete tasks with a confirmation dialog.
- Filter tasks by status and priority.
- Search tasks by title and description.
- Sort tasks by creation date and priority.
- Persist tasks in MongoDB.
- Remember selected filters and UI preferences after refresh.
- Server-side input validation and meaningful error responses.
- Loading, empty, and error states.
- Automated backend tests.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Testing**
- Node.js Test Runner
- Supertest

## Project Structure

```text
softsensor-task-tracker/
├── client/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       ├── App.tsx
│       └── main.tsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── tests/
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sahil-Grewal/softsensor-task-tracker.git
cd softsensor-task-tracker
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
MONGODB_TEST_URI=your_test_database_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB connection string placeholders with your own database connection details.

### 3. Start the backend

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The backend runs on:

`http://localhost:5000`

### 4. Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

Optionally, create a `.env` file in the `client` directory to configure the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the frontend

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal, usually:

`http://localhost:5173`

## API Endpoints

All task endpoints use the `/api/tasks` base path.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?status=Done` | Filter tasks by status |
| PATCH | `/api/tasks/:id` | Update task information |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Fields

| Field | Description |
|---|---|
| title | Required, maximum 100 characters |
| description | Optional task description |
| status | To Do, In Progress, or Done |
| priority | Low, Medium, or High |
| createdAt | Automatically generated creation timestamp |
| updatedAt | Automatically updated modification timestamp |

## Running Tests

Backend tests are written using Node.js's built-in test runner and Supertest.

Before running the tests, configure `MONGODB_TEST_URI` in the server `.env` file with a separate test database connection string.

From the `server` directory, run:

```bash
npm test
```

The tests cover task creation, retrieval, validation, updates, and deletion.

## Technical Decisions

- **MongoDB with Mongoose:** Used for document-based task storage and schema-level validation.
- **React with TypeScript:** Used to build a component-based frontend with typed task data and API responses.
- **Express controllers and routes:** Kept API routing and business logic organized separately.
- **Custom React hook:** Task-related state and API operations are managed through a reusable `useTasks` hook.
- **Service layer:** API requests are separated from UI components.
- **Server-side validation:** Incoming data is validated before database operations.
- **Reusable components:** Forms, task cards, filters, and confirmation dialogs are kept separate for maintainability.
- **Local storage:** Used for non-sensitive UI preferences such as filters, sorting, search, and expanded task details. MongoDB remains the source of truth for task records.

## Assumptions and Limitations

- Authentication and authorization are outside the scope of this assignment.
- The application currently uses a single shared task collection.
- Task status and priority values are restricted to the predefined options.
- The frontend and backend are configured for local development.
- Cloud deployment is not included.
- Local storage contains UI preferences only and is not used for storing task records or sensitive credentials.

## Production Authentication and Access Control

For a production application, authentication and authorization could be added using:

- User registration and login with securely hashed passwords.
- JWT-based authentication using secure, HTTP-only cookies.
- Authentication middleware to verify users on protected API routes.
- User-specific task ownership using a `userId` field in the task model.
- Authorization checks to ensure users can access and modify only their own tasks.
- HTTPS, secure environment-variable management, and appropriate security protections.

## Future Improvements

With additional development time, the application could be improved by adding:

- User authentication and individual task management.
- Pagination for large task collections.
- More advanced search and filtering.
- Task due dates and reminders.
- Improved accessibility and keyboard navigation.
- Frontend automated tests.
- Cloud deployment and CI/CD integration.

---

**Developed by Sahil Grewal**

MERN Stack Developer