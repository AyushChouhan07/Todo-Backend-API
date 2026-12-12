# Todo Backend API

A RESTful CRUD API built with Node.js, Express, Mongoose, and MongoDB.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

## Setup

```bash
npm install
npm run dev
```

Create a `.env` file in the project root:

```env
PORT=3000
DATABASE_URL=<your-mongodb-connection-string>
```

- `PORT` is optional and defaults to `4000`.
- `DATABASE_URL` must point to a valid MongoDB database.
- Keep `.env` private and never commit it to source control.

Production mode:

```bash
npm start
```

Base URL:

```text
http://localhost:<PORT>/api/v1
```

## Todo Model

The title field is named `tittle`.

```json
{
  "_id": "<MongoDB ObjectId>",
  "tittle": "Learn Express",
  "description": "Complete the Express.js tutorial",
  "CreatedAt": "<ISO date>",
  "UpdatedAt": "<ISO date>",
  "__v": 0
}
```

| Field | Type | Required | Constraint |
|---|---|---|---|
| `tittle` | String | Yes | Maximum 50 characters |
| `description` | String | Yes | Maximum 50 characters |
| `CreatedAt` | Date | Generated | Defaults to current date/time |
| `UpdatedAt` | Date | Generated | Defaults to current date/time |

## API Endpoints

### Create Todo

```http
POST /api/v1/createtodo
Content-Type: application/json
```

```json
{
  "tittle": "Learn Express",
  "description": "Complete the Express.js tutorial"
}
```

Response: `200 OK`

```json
{
  "success": true,
  "data": "<created todo object>",
  "message": "entry created successfully"
}
```

### Get All Todos

```http
GET /api/v1/gettodos
```

Response: `200 OK`

```json
{
  "success": true,
  "data": "<array of todo objects>",
  "message": "entire todo data fetched"
}
```

### Get Todo by ID

```http
GET /api/v1/gettodobyid/:id
```

Success response: `200 OK`

```json
{
  "success": true,
  "data": "<todo object>",
  "message": "Todo data by <id> fetched"
}
```

Not-found response: `404 Not Found`

```json
{
  "success": false,
  "message": "no data found by given id"
}
```

### Update Todo

```http
PUT /api/v1/updatetodobyid/:id
Content-Type: application/json
```

```json
{
  "tittle": "Updated Todo",
  "description": "Updated description"
}
```

Response: `200 OK`

```json
{
  "success": true,
  "data": "<todo object before update>",
  "message": "Todo data udated "
}
```

### Delete Todo

```http
DELETE /api/v1/deletetodobyid/:id
```

Response: `200 OK`

```json
{
  "success": true,
  "message": "deleted succesfully"
}
```

## Common Errors

Create/validation errors:

```json
{
  "success": false,
  "data": "internal server error",
  "message": "<Mongoose validation error>"
}
```

Server/database errors: `500 Internal Server Error`

```json
{
  "success": false,
  "message": "<error message>"
}
```

## Root Route

```http
GET /
```

Response:

```html
<h1>this is home page</h1>
```

## Project Files

```text
config/database.js
controller/
models/todo.js
routes/todos.js
index.js
package.json
.env
```
