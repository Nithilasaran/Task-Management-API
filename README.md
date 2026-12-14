# Task Management API

A RESTful Task Management API built using Node.js, Express.js, MongoDB and Mongoose.

## Project Overview

The Task Management API allows users to create, view, update, search, filter and delete tasks through RESTful API endpoints.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- Git and GitHub

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve a task by ID
- Update tasks using PUT
- Partially update tasks using PATCH
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date
- Input validation and error handling

## Task Properties

| Property | Description |
|---|---|
| title | Task title (required) |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task due date |

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Nithilasaran/Task-Management-API.git
```

2. Navigate to the project folder:

```bash
cd Task-Management-API
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://nithilasaran1601_db_user:NithilaSaran@cluster0.mmapcg4.mongodb.net/
```

5. Start the development server:

```bash
npm run dev
```

The API runs locally at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a task by ID |
| PUT | /api/tasks/:id | Update a task |
| PATCH | /api/tasks/:id | Partially update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Query Parameters

- `?status=Pending`
- `?priority=High`
- `?search=MongoDB`
- `?sort=newest`
- `?sort=oldest`

Multiple filters can be combined.

## Deployment

**Live API URL:** https://task-management-api-1-lu29.onrender.com

## Screenshots

### API Home
<img width="685" height="212" alt="Screenshot 2026-12-14 142232" src="https://github.com/user-attachments/assets/029de1d5-cc68-4065-b02f-6841fc88abc3" />


### Health Check
<img width="655" height="411" alt="Screenshot 2026-12-14 142130" src="https://github.com/user-attachments/assets/dfcab7c3-7927-4f33-8a83-a93b9b8037df" />



### Postman API Output

<img width="1258" height="981" alt="Screenshot 2026-12-14 142353" src="https://github.com/user-attachments/assets/c64ea424-92e8-4153-8ac6-41bac200ec7b" />



## Repository

https://github.com/Nithilasaran/Task-Management-API

## Author

Developed as an individual REST API project.
