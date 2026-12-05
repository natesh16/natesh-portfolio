---
title: "REST API Design, Express Middleware & API Testing: Complete Guide"
date: 2026-12-05
summary: "Learn REST API design best practices, Express.js middleware pipelines, Morgan request logging, reusable validation, centralized error handling, HTTP status codes, and how to test APIs with Postman or Thunder Client."
image: /blog/rest-api-developer-guide-infographic.png
tags: REST API, Express.js, Middleware, API Testing, Postman, Thunder Client, Node.js, Backend Development
---

Creating a few Express.js routes is a good start, but reliable APIs also need predictable URLs, input validation, consistent errors, request logging, and repeatable tests. These pieces help front-end clients understand how to work with your backend and make problems easier to diagnose.

This guide builds on [the first Express.js Library Inventory API tutorial](/blog/building-first-express-server-rest-api). You will extend the same ideas with REST conventions, an ordered middleware pipeline, reusable validation, centralized error handling, and a practical workflow for testing requests in Postman or Thunder Client.

![REST API design, Express.js middleware pipeline, and API testing workflow overview](/blog/rest-api-developer-guide-infographic.png)

## What you will learn

- Design resource-oriented REST API URLs.
- Choose HTTP methods and status codes that communicate the result.
- Understand global, built-in, third-party, route-level, and error-handling middleware.
- Add request logging with Morgan.
- Validate incoming data before it reaches a route handler.
- Return consistent errors through centralized error middleware.
- Organize and test API requests in Postman or Thunder Client.

## REST API design: model resources in your URLs

REST (Representational State Transfer) is an architectural style for designing networked applications. In a REST API, URLs identify resources, and HTTP methods describe the operation to perform on those resources.

Prefer plural resource names such as `/api/books` and `/api/users`. Let the method express the action:

| Method | Endpoint | Typical purpose |
| --- | --- | --- |
| GET | `/api/books` | List books |
| GET | `/api/books/42` | Retrieve one book |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/42` | Replace a book |
| PATCH | `/api/books/42` | Partially update a book |
| DELETE | `/api/books/42` | Remove a book |

Avoid action-based paths such as `/api/getBooks` or `/api/createBook`. The HTTP method already communicates the action, while the path names the resource.

### Understand HTTP method semantics

`GET` retrieves data and should not change server state. `POST` usually creates a resource and is generally not idempotent: repeating the same request may create multiple records. `PUT` replaces a resource and is intended to be idempotent. `PATCH` applies a partial update, and whether repeating it is idempotent depends on the operation. `DELETE` removes a resource and is idempotent in its intended effect: after the resource is gone, another delete does not remove anything else.

These conventions make an API more predictable for clients and help developers reason about retries and caching.

## Choose meaningful HTTP status codes

An API response should communicate the outcome through its status code as well as its response body. For example, a missing book should not be returned as `200 OK`.

| Status | Meaning | Common use |
| --- | --- | --- |
| `200 OK` | Request succeeded | Fetch, update, or delete with a response body |
| `201 Created` | A resource was created | Successful POST |
| `204 No Content` | Request succeeded without a response body | Successful delete |
| `400 Bad Request` | Client sent invalid input | Validation error |
| `401 Unauthorized` | Authentication is missing or invalid | Sign-in required |
| `403 Forbidden` | Client is authenticated but not allowed | Permission failure |
| `404 Not Found` | Resource or endpoint does not exist | Unknown ID or route |
| `500 Internal Server Error` | Unexpected server-side failure | Unhandled application error |

Use a consistent JSON structure for responses so clients can handle success and failure in a predictable way:

```js
res.status(201).json({
  success: true,
  message: "Book created successfully",
  data: newBook
});
```

## How the Express middleware pipeline works

Middleware functions run during the request-response lifecycle. A standard middleware receives `(req, res, next)`: the request, the response, and a function for passing control onward.

![Express.js middleware flow from incoming request through logging, body parsing, validation, route handling, and response](/blog/express-middleware-api-testing-workflow.png)

Middleware can inspect or change the request, end the response, or call `next()` to continue. If it does neither, the request remains open and the client waits. If it calls `next(error)`, Express skips regular middleware and passes control to error-handling middleware.

The order matters. A typical application flow looks like this:

1. Request logging.
2. JSON body parsing.
3. Route matching and route-level validation.
4. Route handler or controller.
5. Not-found fallback.
6. Centralized error handler.

### Built-in JSON parser

Register Express's JSON parser before routes that read `req.body`. A body size limit helps reject unexpectedly large payloads:

```js
app.use(express.json({ limit: "10kb" }));
```

### Third-party request logging with Morgan

Morgan records useful request details such as method, URL, status, and response time. Install it in your Express project with `npm install morgan`, then register it near the start of the middleware stack:

```js
import morgan from "morgan";

app.use(morgan("dev"));
```

Example output might look like `GET /api/books 200 4.215 ms`. Keep logs useful, and avoid logging secrets or sensitive request bodies.

### Custom middleware

Custom middleware is useful for application-specific behavior. This simple logger records the timestamp, method, and requested path:

```js
function requestLogger(req, res, next) {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
}

app.use(requestLogger);
```

Middleware can be registered globally with `app.use()` or only for a route. Route-level middleware is a good fit for validation that applies to a particular operation.

## Create reusable validation middleware

Validation belongs before the controller logic that uses the data. The middleware below checks that a request has a non-empty title and author with at least two characters. It safely handles a missing body and forwards a validation error to the error handler:

```js
function validateBookBody(req, res, next) {
  const { title, author } = req.body ?? {};

  if (typeof title !== "string" || title.trim().length < 2) {
    const error = new Error("Title must contain at least 2 characters.");
    error.statusCode = 400;
    return next(error);
  }

  if (typeof author !== "string" || author.trim().length < 2) {
    const error = new Error("Author must contain at least 2 characters.");
    error.statusCode = 400;
    return next(error);
  }

  next();
}
```

Attach it to the route that creates a book:

```js
app.post("/api/books", validateBookBody, createBook);
```

When the input is invalid, `next(error)` skips `createBook`. When validation succeeds, `next()` passes control to the next handler. Reusable validation reduces duplication and keeps route handlers focused on the operation.

![REST API design with an Express middleware pipeline, resource methods, and API client response](/blog/rest-api-design-express-middleware.png)

## Centralize error handling

Express error-handling middleware has four arguments: `(err, req, res, next)`. Register it after the routes and the not-found fallback. It can turn errors from parsing, validation, or route logic into a consistent JSON response.

```js
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || 500;
  console.error(`${req.method} ${req.originalUrl}:`, err.message);

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? "Internal Server Error" : err.message
  });
}
```

Pass errors to the handler with `next(error)`. For example, when a book ID is valid but does not match a record, create an error with status `404` and forward it. Avoid sending stack traces or internal details to clients for server errors; log diagnostic details on the server instead.

An unknown-route fallback can also forward an error, so clients receive the same JSON shape instead of Express's default HTML response:

```js
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use(errorHandler);
```

In Express 5, rejected promises from async route handlers are forwarded to error handling automatically. In Express 4, asynchronous errors generally need explicit `next(error)` handling or an async wrapper.

## Put the pieces together

Here is a compact example that combines Morgan, JSON parsing, request logging, route validation, and centralized errors. The routes use an in-memory array for demonstration, so its data resets when the process restarts.

```js
import express from "express";
import morgan from "morgan";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(express.json({ limit: "10kb" }));
app.use(requestLogger);

const books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", available: true },
  { id: 2, title: "You Don't Know JS", author: "Kyle Simpson", available: true }
];
let nextId = 3;

app.get("/api/books", (req, res) => {
  res.status(200).json({ success: true, count: books.length, data: books });
});

app.get("/api/books/:id", (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Book ID must be a positive integer.");
    error.statusCode = 400;
    return next(error);
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    const error = new Error("Book not found.");
    error.statusCode = 404;
    return next(error);
  }

  res.status(200).json({ success: true, data: book });
});

app.post("/api/books", validateBookBody, (req, res) => {
  const { title, author, available = true } = req.body;
  if (typeof available !== "boolean") {
    const error = new Error("Available must be a boolean.");
    error.statusCode = 400;
    throw error;
  }

  const book = { id: nextId++, title: title.trim(), author: author.trim(), available };
  books.push(book);
  res.status(201).json({ success: true, message: "Book created successfully.", data: book });
});

app.delete("/api/books/:id", (req, res, next) => {
  const id = Number(req.params.id);
  const index = books.findIndex((item) => item.id === id);
  if (index === -1) {
    const error = new Error("Book not found.");
    error.statusCode = 404;
    return next(error);
  }

  const [deletedBook] = books.splice(index, 1);
  res.status(200).json({ success: true, data: deletedBook });
});

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});
app.use(errorHandler);

app.listen(PORT, () => console.log(`API listening at http://localhost:${PORT}`));
```

This example uses `requestLogger`, `validateBookBody`, and `errorHandler` from the preceding snippets. It focuses on middleware flow and demonstrates GET, POST, and DELETE. Add PUT and PATCH using the same validation and error-handling patterns as your API requires.

## Test your API with Postman or Thunder Client

Testing an API means checking more than whether a response body appears. Verify the status code, response data, headers, and behavior for invalid and missing resources.

![API testing workflow using Postman and Thunder Client for an Express.js REST API](/blog/rest-api-architecture-testing-workflow.png)

### Postman

Postman is a standalone API development and testing platform. It supports collections, environments, saved requests, response inspection, and automated tests. A collection is a convenient place to group the endpoints for a project such as a Library Inventory API.

### Thunder Client

Thunder Client is an API client available inside Visual Studio Code. It lets you send requests and inspect responses without leaving the editor, and supports saved requests, collections, and environment variables.

| Feature | Postman | Thunder Client |
| --- | --- | --- |
| Typical setup | Standalone app or web client | VS Code extension |
| Saved requests and collections | Yes | Yes |
| Environment variables | Yes | Yes |
| Automated testing | Broad testing features | Lightweight testing features |
| IDE integration | Separate client | Inside VS Code |

Choose the tool that fits your workflow. The important part is to save and repeat your checks instead of testing endpoints only once by hand.

### A repeatable API testing workflow

1. Start the Express server with `npm run dev`.
2. Create a collection named `Library Inventory API`.
3. Add an environment variable such as `baseUrl = http://localhost:3000/api`.
4. Use `{{baseUrl}}/books` for requests so the host is easy to change.
5. Test each HTTP method with valid and invalid data.
6. Check status codes, JSON bodies, headers, and response times.

Example checks include:

| Request | Expected result |
| --- | --- |
| `GET {{baseUrl}}/books` | `200 OK` with a list |
| `POST {{baseUrl}}/books` with valid title and author | `201 Created` |
| `POST {{baseUrl}}/books` with a one-character title | `400 Bad Request` |
| `GET {{baseUrl}}/books/999` | `404 Not Found` |
| `GET http://localhost:3000/unknown-path` | `404 Not Found` with JSON |
| `DELETE {{baseUrl}}/books/1` | `200 OK` with the deleted book in this example |

Test both success and failure scenarios. A useful test collection documents how the API should behave and helps catch regressions when routes change.

## REST API and middleware best practices

- Use resource-based URLs and standard HTTP methods.
- Return status codes that match the outcome.
- Keep response shapes consistent across endpoints.
- Parse and validate request data before using it.
- Reuse middleware for logging, validation, and shared behavior.
- Register the 404 fallback and error handler after the routes.
- Keep sensitive data and internal stack traces out of client responses.
- Store API requests in collections and use environment variables for configuration.
- Use persistent database storage when data must survive a server restart.

## What comes next: MongoDB and Mongoose

The example API still stores books in memory, so all changes disappear after a restart. The next step is to connect Express to persistent storage with MongoDB and Mongoose, then add schemas, database validation, and a model-controller-route structure.

## Conclusion

REST conventions give your endpoints a predictable shape, while Express middleware provides reusable steps for parsing, logging, validating, and handling errors. Combine those patterns with a repeatable Postman or Thunder Client collection, and you have a stronger foundation for building and maintaining a Node.js REST API.

Design clear resources, keep middleware focused, return accurate status codes, and test both successful and failing requests as your API grows.
