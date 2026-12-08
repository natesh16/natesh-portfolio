---
title: "Building a Complete CRUD REST API with Express & Mongoose (MVC Architecture)"
date: 2026-12-08
level: "Intermediate"
image: /blog/building-crud-rest-api-mvc-mongoose.png
---

# Building a Complete CRUD REST API with Express & Mongoose (MVC Architecture)

**LEVEL:** Intermediate

## LEARNING OBJECTIVES

- Structure a Node.js and Express backend following Model-View-Controller (MVC) architectural separation.
- Implement complete Create, Read, Update, and Delete (CRUD) routes interacting with MongoDB Atlas.
- Enforce update validations and intercept malformed MongoDB ObjectIDs cleanly before they trigger 500 server errors.

====================================================================
INTRODUCTION
====================================================================

When you first wire Express to MongoDB, putting your database connection, Mongoose schemas, and route handlers inside a single server.js file works fine for testing. However, once your application grows beyond five or six endpoints, a monolithic server file becomes difficult to debug, test, or extend without breaking unrelated features.

In this guide, we will refactor our TaskFlow backend into a clean Model-View-Controller (MVC) folder structure, implement all five core RESTful CRUD endpoints using Mongoose, and harden our controllers against invalid MongoDB ObjectIDs and silent validation bypasses.

====================================================================
1. THE MVC FOLDER ARCHITECTURE FOR REST APIS
====================================================================

Traditional web frameworks use Model-View-Controller (MVC) to separate database logic (Model), HTML templates (View), and request handling (Controller). In a modern MERN stack backend, React handles the user interface on the client side—meaning your Express server replaces HTML views with structured JSON responses.

Here is how a production-standard Express API organizes responsibilities across dedicated directories:

taskflow-api/
├── config/
│   └── db.js               # Asynchronous MongoDB Atlas connection setup
├── models/
│   └── Task.js             # Mongoose schema, data types, and validation rules
├── controllers/
│   └── taskController.js   # Request parsing, business logic, and Mongoose queries
├── routes/
│   └── taskRoutes.js       # Express Router mapping HTTP verbs and URLs to controllers
├── .env                    # Sensitive environment variables (MONGO_URI, PORT)
├── .gitignore              # Excludes .env and node_modules from version control
└── server.js               # Entry point that initializes Express and mounts routes

### Why Separate Routes from Controllers?

- **Scannable API Surface**: Opening `routes/taskRoutes.js` gives you an immediate map of every URL and HTTP method your resource supports in under 15 lines of code.
- **Isolated Business Logic**: Keeping database queries inside `controllers/taskController.js` makes your logic modular, readable, and easy to unit-test independently of Express routing.
- **Frontend-Ready Decoupling**: Because every controller returns predictable JSON payloads and standard HTTP status codes, your React frontend (or a mobile app) can consume the exact same API without backend changes.

### Task API Endpoint and HTTP Status Code Reference:

| Endpoint | Method | Controller | Mongoose Operation | Status Codes |
|---|---|---|---|---|
| `/api/tasks` | POST | `createTask` | `Task.create()` | 201 Created / 400 Bad Request |
| `/api/tasks` | GET | `getAllTasks` | `Task.find()` | 200 OK |
| `/api/tasks/:id` | GET | `getTaskById` | `Task.findById()` | 200 OK / 400 Invalid ID / 404 Not Found |
| `/api/tasks/:id` | PATCH | `updateTask` | `Task.findByIdAndUpdate()` | 200 OK / 400 Invalid / 404 Not Found |
| `/api/tasks/:id` | DELETE | `deleteTask` | `Task.findByIdAndDelete()` | 200 OK / 400 Invalid ID / 404 Not Found |

====================================================================
2. DATA CREATION & QUERY ROUTES (POST AND GET)
====================================================================

Collection-level endpoints operate on the `/api/tasks` path to insert new documents into MongoDB and retrieve existing task lists.

#### Creating Documents with `POST /api/tasks`:

- **Explicitly Whitelist Fields**: Never pass raw `req.body` directly into `Task.create(req.body)`. Instead, destructure only the allowed fields (`title`, `description`, `status`, `priority`, `dueDate`). This prevents malicious clients from injecting unintended fields if your schema later adds properties like `ownerId` or `isAdmin`.
- **Return HTTP 201 Created**: When `Task.create()` succeeds, respond with status 201 and return the newly saved document. Including the generated `_id` and `createdAt` timestamp lets your frontend append the item to UI state immediately without making a second GET request.
- **Catch Schema Validation Errors**: If a client omits a required `title` or passes an invalid `priority` string, Mongoose throws a `ValidationError`. Catch this error name explicitly and return HTTP 400 Bad Request with the validation message.

#### Querying Documents with `GET /api/tasks`:

- **Support Optional Query Filters**: Check `req.query` for optional parameters like `?status=pending` or `?priority=high` and build a dynamic filter object to pass into `Task.find(filter)`. If no query parameters are provided, an empty object `{}` returns all tasks.
- **Sort Predictably**: Chain `.sort({ createdAt: -1 })` onto `Task.find()` so newly created tasks appear first by default.

====================================================================
3. TARGETED READ, UPDATE & DELETE ROUTES (:ID)
====================================================================

Item-level endpoints operate on `/api/tasks/:id` to inspect, modify, or remove a single document identified by its MongoDB `_id`.

#### Three Critical Rules for Update and Delete Controllers:

1. **Prefer PATCH Over PUT for Partial Updates**:
   In REST conventions, `PUT` replaces an entire resource, whereas `PATCH` applies partial updates. Using `PATCH /api/tasks/:id` allows a client to toggle `{ "status": "completed" }` without re-sending the task's title, description, and dueDate.

2. **Always Pass `{ new: true, runValidators: true }` to `findByIdAndUpdate()`**:
   By default, Mongoose's `Task.findByIdAndUpdate()` has two behaviors that frequently cause subtle bugs in production:
   - It returns the old document as it looked **BEFORE** the update unless you pass `new: true`.
   - It skips your schema's `enum`, `required`, and `maxlength` validators during updates unless you pass `runValidators: true`. Without this flag, a `PATCH` request sending `{ "status": "finished" }` will bypass your schema `enum` and save invalid data directly to MongoDB.

3. **Always Check for Null Results (HTTP 404 Not Found)**:
   If a client sends a valid 24-character ObjectID for a task that was already deleted, `Task.findById()`, `Task.findByIdAndUpdate()`, and `Task.findByIdAndDelete()` do not throw an error—they resolve to `null`. Always check if `(!task)` and return HTTP 404 Not Found.

#### Real-World Debugging Example:

> "I once debugged a React form that would update the task status visually but the database wouldn't reflect the change. The issue? I was sending `{ status: 'completed' }` via PATCH without `{ runValidators: true }`, so Mongoose silently accepted the value even though my schema enum only allowed `['pending', 'in-progress', 'completed']`. The UI appeared updated but the backend data was stale. Adding `runValidators: true` caught the mismatch immediately, and adding `{ new: true }` ensured the response payload showed the updated document instead of the pre-update state."

====================================================================
4. HANDLING INVALID OBJECT IDS (CASTERROR) CLEANLY
====================================================================

Every document in MongoDB receives an automatic 12-byte BSON ObjectID represented as a 24-character hexadecimal string (for example, `6755a1b2c3d4e5f60718293a`).

#### What Happens When a Client Sends a Malformed ID?

If someone requests `GET /api/tasks/12345` or makes a typo in the URL, Mongoose attempts to cast "12345" into a MongoDB ObjectID, fails, and throws a `CastError`. Without explicit handling, that exception falls into your generic catch block and returns an HTTP 500 Internal Server Error—making a simple client URL typo look like a server crash.

#### Two-Layer ObjectID Protection:

1. **Pre-Query Validation Guard**:
   Before calling MongoDB, validate the route parameter using both `mongoose.Types.ObjectId.isValid(id)` and a strict 24-character hex regex (`/^[0-9a-fA-F]{24}$/.test(id)`). Checking the regex alongside `isValid()` closes a well-known edge case where 12-character arbitrary strings can pass legacy BSON byte-length checks. If validation fails, immediately return HTTP 400 Bad Request without wasting a network round-trip to Atlas.

2. **Catch Block Error Classification**:
   Inside your `catch (error)` block, inspect `error.name`. If `error.name === 'CastError'` or `error.name === 'ValidationError'`, return HTTP 400 Bad Request. Reserve HTTP 500 strictly for genuine infrastructure or unhandled server exceptions.

====================================================================
5. HANDS-ON EXERCISE: REFACTOR TO MVC AND VERIFY IN POSTMAN
====================================================================

Follow these steps to refactor your Day 2 Express project into a full MVC backend and verify data persistence in MongoDB Atlas.

#### Step 1: Create the Folder Structure

Ensure your project root contains the following folders and files (keeping your existing `.env`, `config/db.js`, and `models/Task.js` from Day 2):

- `config/db.js`
- `models/Task.js`
- `controllers/taskController.js`
- `routes/taskRoutes.js`
- `server.js`

#### Step 2: Implement `controllers/taskController.js`

Create `controllers/taskController.js` and add all five CRUD controller functions with ObjectID guards, field whitelisting, and update validation enabled:

```javascript
const mongoose = require('mongoose');
const Task = require('../models/Task');

// Strict 24-character hexadecimal ObjectID validator
const isValidObjectId = (id) =>
  mongoose.Types.ObjectId.isValid(id) && /^[0-9a-fA-F]{24}$/.test(id);

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
    });

    return res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server error while creating task',
    });
  }
};

// @desc    Get all tasks (supports ?status= and ?priority= filters)
// @route   GET /api/tasks
const getAllTasks = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching tasks',
    });
  }
};

// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Task ID format',
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving task',
    });
  }
};

// @desc    Update an existing task by ID
// @route   PATCH /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Task ID format',
      });
    }

    // Whitelist updatable fields to prevent mass-assignment
    const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const task = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Server error while updating task',
    });
  }
};

// @desc    Delete a task by ID
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Task ID format',
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: { id },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting task',
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
```

#### Step 3: Configure `routes/taskRoutes.js`

Create `routes/taskRoutes.js` to bind your REST endpoints cleanly to the controller functions:

```javascript
const express = require('express');
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

router.route('/')
  .post(createTask)
  .get(getAllTasks);

router.route('/:id')
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;
```

#### Step 4: Mount the Router in `server.js`

Update `server.js` to load environment variables, parse incoming JSON payloads, mount `/api/tasks`, and await the database connection before listening for traffic:

```javascript
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Body parser middleware
app.use(express.json());

// Mount MVC routes
app.use('/api/tasks', taskRoutes);

const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
```

#### Step 5: Verify CRUD Persistence in Postman

Start your server with `node server.js` and run these five checks in Postman:

1. **Create a Task** (`POST http://localhost:5000/api/tasks`):
   Send the following JSON body:
   ```json
   {
     "title": "Build MVC Task API",
     "description": "Implement all 5 CRUD routes with ObjectID validation",
     "priority": "high",
     "dueDate": "2026-12-15"
   }
   ```
   **Expected Result**: HTTP 201 Created with your saved document. Copy the generated `_id` value.

2. **Test Malformed ID Handling** (`GET http://localhost:5000/api/tasks/not-a-valid-id`):
   **Expected Result**: HTTP 400 Bad Request with `{ "success": false, "message": "Invalid Task ID format" }` and zero server crashes.

3. **Update Task Status** (`PATCH http://localhost:5000/api/tasks/<copied_id>`):
   Send `{ "status": "completed" }` in the request body.
   **Expected Result**: HTTP 200 OK showing `"status": "completed"` immediately in the response payload. Next, test `{ "status": "invalid-status" }` and confirm Mongoose returns HTTP 400 Bad Request.

4. **Verify Persistence Across Server Restarts**:
   Stop your Node server in the terminal (`Ctrl + C`), restart it with `node server.js`, and send `GET http://localhost:5000/api/tasks/<copied_id>`.
   **Expected Result**: HTTP 200 OK returning your updated task directly from MongoDB Atlas.

5. **Delete the Task** (`DELETE http://localhost:5000/api/tasks/<copied_id>`):
   **Expected Result**: HTTP 200 OK confirming deletion. Sending a subsequent GET to the same ID should now return HTTP 404 Not Found.

====================================================================
NEXT STEP
====================================================================

**Phase 2 complete!** You now possess an isolated, fully functional backend database API. Tomorrow, we begin **Phase 3** by building modern client interfaces using React.js.