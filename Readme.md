# Todo Backend API

A RESTful API for managing todos, built with Node.js, Express.js, and MongoDB. This project provides CRUD operations for todos and follows a clean MVC architecture.

## Features

- Create a Todo
- Get All Todos
- Get Todo by ID
- Update Todo
- Delete Todo
- MongoDB Integration
- Express Routing
- Error Handling
- MVC Project Structure

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemon
- dotenv

## Project Structure

```
Todo-Backend-API/
│
├── config/
├── controllers/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/AyushChouhan07/Todo-Backend-API.git
```

### Navigate to Project Directory

```bash
cd Todo-Backend-API
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
```

### Run the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## API Endpoints

### Create Todo

```http
POST /api/todos
```

Request Body:

```json
{
  "title": "Learn Express",
  "description": "Complete Express.js tutorial"
}
```

### Get All Todos

```http
GET /api/todos
```

### Get Todo By ID

```http
GET /api/todos/:id
```

### Update Todo

```http
PUT /api/todos/:id
```

Request Body:

```json
{
  "title": "Updated Todo",
  "description": "Updated Description"
}
```

### Delete Todo

```http
DELETE /api/todos/:id
```

## Sample Response

```json
{
  "_id": "675xxxxxxxxxxxx",
  "title": "Learn Express",
  "description": "Complete Express.js tutorial",
  "createdAt": "2026-12-12T10:00:00.000Z"
}
```

## Future Improvements

- User Authentication (JWT)
- Todo Completion Status
- Priority Levels
- Due Dates
- Pagination & Filtering

## Author

Ayush Chouhan

## License

This project is licensed under the MIT License.