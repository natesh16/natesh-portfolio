---
title: "Building Your First Express.js Server: Routing, Requests & REST API Tutorial"
date: 2026-12-05
summary: "Build a Node.js server with Express.js and learn HTTP routing, middleware, req.params, req.query, req.body, JSON responses, and CRUD REST API design through a practical library inventory example."
image: /blog/express-library-api-tutorial.png
tags: Express.js, Node.js, REST API, Backend Development, JavaScript, Web Development, Tutorial
---

Every web application needs a backend that can receive requests, work with data, and send useful responses. If you are building an inventory app, for example, users need to list books, add new titles, update details, and remove records that are no longer available.

Node.js lets you write that server in JavaScript. Its built-in `http` module works, but parsing URLs and managing responses by hand adds boilerplate. **Express.js** is a lightweight Node.js web framework that makes this work easier with routing, middleware, and a consistent request-response API.

In this Express.js tutorial, you will create a server and build a small Library Inventory REST API. Along the way, you will learn how HTTP methods map to CRUD operations and when to use `req.params`, `req.query`, and `req.body`.

![Building a first Express.js server with a library inventory REST API](/blog/express-library-api-tutorial.png)

## What you will build

By the end, you will know how to:

- Create and run a Node.js Express server.
- Parse JSON request bodies with `express.json()` middleware.
- Define GET, POST, PUT, and DELETE routes.
- Read route parameters, query strings, and request bodies.
- Return JSON with suitable HTTP status codes.
- Validate input and handle missing resources in a CRUD API.
- Try endpoints with cURL or an API client such as Postman.

## Why use Express.js?

Express gives a Node.js application a clear way to match an incoming HTTP method and URL to a handler. Middleware can run between the request arriving and the response being sent. That is where applications commonly parse JSON, log requests, check authentication, or validate input.

```js
app.get("/api/books", (req, res) => {
  res.json({ message: "Fetching books" });
});
```

Here `app.get()` registers a route, `req` contains information about the incoming request, and `res` provides methods for sending the response.

## Set up a Node.js project

Install a supported Node.js release and npm, then create a project and add Express:

```bash
mkdir express-library-api
cd express-library-api
npm init -y
npm install express
```

For this tutorial, use ES modules. Add `"type": "module"` to `package.json` and define convenient scripts:

```json
{
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  }
}
```

The `type` setting allows `import` syntax in `.js` files. If you prefer CommonJS, use `require()` consistently instead.

## Create your first Express server

Create `server.js`. Configure middleware before the routes that depend on it, then start listening on a port:

```js
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Library Inventory API is running"
  });
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
```

Run the server with `npm run dev`, then visit `http://localhost:3000`. The `express.json()` middleware parses JSON payloads and makes the result available as `req.body`. Without it, JSON body data is not parsed for your route handler.

## HTTP methods and REST API routes

A REST API exposes resources through URLs and uses HTTP methods to describe the requested operation. For the `books` resource, a common route design is:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/books` | List books, optionally filtered |
| GET | `/api/books/:id` | Retrieve one book |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/:id` | Replace an existing book |
| DELETE | `/api/books/:id` | Delete a book |

These are the core **CRUD operations**: Create, Read, Update, and Delete. A route is matched using both its method and URL. `GET /api/books` and `POST /api/books` share a path but perform different operations.

## Express request data: params, query, and body

Choosing the right request property makes an API easier to understand and use.

### Route parameters with `req.params`

Use a route parameter to identify a particular resource in the URL path. For `GET /api/books/42`, Express matches `:id` and provides its value in `req.params`:

```js
app.get("/api/books/:id", (req, res) => {
  const { id } = req.params; // "42"
  res.json({ bookId: id });
});
```

Route parameters are useful for identifying a book, user, order, or other specific resource. Values arrive as strings, so convert and validate an ID before using it as a number.

### Query strings with `req.query`

Use query parameters for optional filters, search, sorting, and pagination. In `GET /api/books?genre=scifi&limit=5`, Express exposes the values through `req.query`:

```js
app.get("/api/books", (req, res) => {
  const { genre, limit } = req.query;
  res.json({ genre, limit });
});
```

Query values are generally strings. Validate them and convert values such as page numbers or limits before using them. Keep filters optional so the same endpoint can return all books or a narrowed result.

### JSON payloads with `req.body`

Use the request body to send the data needed to create or update a resource. A client can send this JSON to `POST /api/books`:

```json
{
  "title": "Dune",
  "author": "Frank Herbert",
  "genre": "scifi"
}
```

After `express.json()` parses the payload, the handler can read `req.body`. Always validate user-supplied fields before storing or using them.

![Express.js request data flow showing req.params, req.query, req.body, route handlers, and JSON status responses](/blog/express-routing-request-data-flow.png)

## Build a Library Inventory CRUD API

The following example uses an in-memory array so you can focus on Express routing. Data stored this way resets when the server restarts; a real application should use a database.

Start with some sample books and an ID counter:

```js
const books = [
  { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "fantasy" },
  { id: 2, title: "Foundation", author: "Isaac Asimov", genre: "scifi" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", genre: "programming" }
];

let nextId = 4;
```

### Read books with GET

Return all books, or filter by a supplied genre query parameter:

```js
app.get("/api/books", (req, res) => {
  const { genre } = req.query;
  const data = genre
    ? books.filter((book) => book.genre.toLowerCase() === String(genre).toLowerCase())
    : books;

  res.status(200).json({ success: true, count: data.length, data });
});

app.get("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ success: false, message: "Invalid book ID" });
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  res.status(200).json({ success: true, data: book });
});
```

### Create a book with POST

Validate the required fields, create a record, and return `201 Created` because a resource was added:

```js
app.post("/api/books", (req, res) => {
  const { title, author, genre } = req.body ?? {};

  if ([title, author, genre].some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({
      success: false,
      message: "Title, author, and genre are required"
    });
  }

  const book = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
    genre: genre.trim()
  };
  books.push(book);

  res.status(201).json({ success: true, data: book });
});
```

### Update a book with PUT

`PUT` represents replacing the editable resource. This example requires all three fields and returns `404` if the requested book does not exist:

```js
app.put("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  const { title, author, genre } = req.body ?? {};
  if ([title, author, genre].some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({ success: false, message: "All book fields are required" });
  }

  Object.assign(book, {
    title: title.trim(),
    author: author.trim(),
    genre: genre.trim()
  });
  res.status(200).json({ success: true, data: book });
});
```

For partial updates, APIs commonly use `PATCH` and validate only the fields that were supplied.

### Delete a book with DELETE

Find the matching array index and remove it. A successful `204 No Content` response has no body:

```js
app.delete("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  books.splice(index, 1);
  res.status(204).end();
});
```

## Return useful HTTP status codes

Use status codes to tell clients what happened. `res.status().json()` sets a status and sends a JSON response:

```js
res.status(200).json({
  success: true,
  data: books,
  message: "Books fetched"
});
```

Typical API responses include:

| Status | Meaning | Example |
| --- | --- | --- |
| `200 OK` | Request succeeded | Books returned |
| `201 Created` | Resource was created | New book added |
| `204 No Content` | Request succeeded without a body | Book deleted |
| `400 Bad Request` | Input is invalid | Missing title |
| `404 Not Found` | Resource does not exist | Unknown book ID |
| `500 Internal Server Error` | Unexpected server failure | Unhandled application error |

Consistent JSON shapes and clear error messages make an API simpler for front-end clients to consume. Avoid returning internal stack traces to clients in production.

## Test your Express REST API

Start the app and try the endpoints with Postman, Thunder Client, or cURL:

```bash
# List all books
curl http://localhost:3000/api/books

# Filter books by genre
curl "http://localhost:3000/api/books?genre=scifi"

# Get one book
curl http://localhost:3000/api/books/2

# Create a book
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","genre":"scifi"}'
```

For the create request, expect `201`. For a missing ID, expect `404`; for invalid input, expect `400`. Test both successful and error cases as you add routes.

## Common Express.js concepts to remember

- **Routing** matches a request's HTTP method and path to a handler.
- **Middleware** runs during the request-response lifecycle.
- **`req.params`** reads dynamic values from the URL path.
- **`req.query`** reads optional values from the query string.
- **`req.body`** reads a parsed request payload when suitable middleware is configured.
- **`res.status()`** sets the HTTP response status code.
- **`res.json()`** sends JSON to the client.
- **CRUD** means Create, Read, Update, and Delete.

## What to learn next

This in-memory API is a starting point. For a production-ready Node.js REST API, replace the array with persistent database storage and explore modular route and controller files, schema validation, authentication and authorization, centralized error handling, logging, rate limiting, CORS configuration, pagination, and API versioning.

## Conclusion

Express.js makes it straightforward to build a Node.js server with readable routes and middleware. You have created a first server, seen how `req.params`, `req.query`, and `req.body` carry different kinds of data, and used GET, POST, PUT, and DELETE to build a Library Inventory CRUD REST API.

Keep the request flow in mind: a client sends a URL, method, and data; Express matches the route; the handler validates and uses the request values; and the server returns a response with an appropriate status code and JSON payload. Build on this foundation with a database, validation, and security as your application grows.

Next, learn how to structure resource-based endpoints, add reusable middleware and centralized error handling, and test your API in [the REST API design and Express middleware guide](/blog/rest-api-design-express-middleware-api-testing).
