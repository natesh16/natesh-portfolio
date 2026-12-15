---
title: "Props, State & Event Handling in React: useState, Controlled Inputs & Lifting State Up"
date: 2026-12-15
summary: "Master React props, the useState hook, state immutability, controlled form inputs, and lifting state up. Build an interactive AddTaskForm component in React step by step."
image: /blog/react-props-state-usestate-controlled-inputs.jpg
tags: React, JavaScript, JSX, useState, Props, Frontend Development, Tutorial
---

**Level:** Intermediate · **Stack:** React, Vite, JavaScript, JSX, CSS

**Learning Objectives:** Pass dynamic data across components using props; manage internal component state using the `useState` hook; build controlled form inputs; and execute state lifting patterns to synchronize sibling components.

In [Getting Started with React & Vite](/blog/getting-started-react-vite-spa-virtual-dom-jsx-components), we scaffolded the TaskFlow layout using static components. Static components are great for structure, but real web applications are alive—they respond to clicks, form submissions, and live data updates. In React, interactivity is powered by two core concepts: **Props** (data passed *into* a component) and **State** (data managed *inside* a component).

![Props, State, and Event Handling in React: useState, controlled inputs, and lifting state up](/blog/react-props-state-usestate-controlled-inputs.jpg)

## 1. Uni-Directional Data Flow & Props

React follows a **one-way (top-down) data flow**: parent components pass data down to child components via **props** (short for *properties*). Props are **read-only**—a child component should never modify the props it receives.

Using ES6 parameter destructuring makes props clean and self-documenting:

```jsx
// Child Component: src/components/TaskCard.jsx
const TaskCard = ({ title, description, priority = "Medium" }) => {
  return (
    <article className="task-card">
      <span className="task-badge">{priority} Priority</span>
      <h3 className="task-title">{title}</h3>
      <p className="task-desc">{description}</p>
    </article>
  );
};

export default TaskCard;
```

```jsx
// Parent Component passing props down
<TaskCard
  title="Master React Props"
  description="Pass dynamic values and callbacks down the component tree."
  priority="High"
/>
```

You can pass **anything** as a prop: strings, numbers, arrays, objects, and even **callback functions** (which allow child components to send data back up to their parent).

## 2. Managing Dynamic State with `useState`

While props come from outside a component, **state** is a component's private memory. Whenever state changes, React automatically re-renders the component to reflect the new UI.

You declare state using the **`useState`** hook:

```jsx
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((prev) => prev + 1)}>
      Clicked {count} times
    </button>
  );
};
```

### State Immutability Rules (Why Direct Mutation Breaks React)

React checks whether state has changed by comparing object references (`oldState === newState`). If you mutate an object or array directly, the reference stays identical—so **React won't re-render the UI**.

| Action | Incorrect (Mutates State) | Correct (Immutable Update) |
| --- | --- | --- |
| **Update number** | `count = 5` | `setCount(5)` |
| **Add to array** | `tasks.push(newTask)` | `setTasks([...tasks, newTask])` |
| **Update object** | `user.name = "Alex"` | `setUser({ ...user, name: "Alex" })` |

## 3. Controlled Inputs & Event Handling

In standard HTML, `<input>` elements manage their own internal text. In React, the best practice is to make them **controlled inputs**—meaning React state is the single source of truth for the input's value.

You achieve this with two attributes:

1. **`value={title}`**: Locks the input display to your React state.
2. **`onChange={(e) => setTitle(e.target.value)}`**: Updates state on every keystroke.

```jsx
const SearchBar = () => {
  const [query, setQuery] = useState("");

  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};
```

Because React controls the value, you can validate input in real time, disable submit buttons when empty, or clear the field instantly with `setQuery("")`.

## 4. Lifting State Up

What happens when two sibling components—like `AddTaskForm` and `TaskList`—need to share the same data?

Since data only flows **downward** in React, you **lift the state up** to their closest common parent (`App.jsx`):

1. The parent holds the `tasks` array in `useState`.
2. The parent passes `tasks` down to the list component as a prop.
3. The parent passes a callback function (`onAddTask`) down to `AddTaskForm` as a prop. When the form submits, it calls `onAddTask(newTask)` to update the parent's state.

```text
           [ App.jsx (holds tasks state) ]
              /                       \
  passes onAddTask()              passes tasks[]
            /                           \
  [ AddTaskForm ]                  [ TaskCard List ]
```

## Hands-On Exercise: Build an Interactive `AddTaskForm` in TaskFlow

Upgrade your **TaskFlow** React application so users can type a task title, description, and priority into a controlled form, validate the input, and dynamically append new `TaskCard` items to the board.

### Step 1: Update `TaskCard` to Accept Props (`src/components/TaskCard.jsx`)

```jsx
const TaskCard = ({ title, description, priority }) => {
  return (
    <article className="task-card">
      <span className="task-badge">{priority} Priority</span>
      <h3 className="task-title">{title}</h3>
      <p className="task-desc">{description}</p>
    </article>
  );
};

export default TaskCard;
```

### Step 2: Create the Controlled `AddTaskForm` (`src/components/AddTaskForm.jsx`)

```jsx
import { useState } from "react";

const AddTaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Basic input validation
    if (title.trim().length < 3) {
      setError("Task title must be at least 3 characters long.");
      return;
    }

    // Build new task object and pass it up to the parent
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim() || "No description provided.",
      priority
    };

    onAddTask(newTask);

    // Reset form fields and error state
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setError("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add New Task</h2>

      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="task-title">Title</label>
        <input
          id="task-title"
          type="text"
          placeholder="e.g., Build REST API routes"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-desc">Description</label>
        <input
          id="task-desc"
          type="text"
          placeholder="Brief task details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <button type="submit" className="submit-btn">
        Add Task
      </button>
    </form>
  );
};

export default AddTaskForm;
```

### Step 3: Lift State Up in `App.jsx` (`src/App.jsx`)

```jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import AddTaskForm from "./components/AddTaskForm";
import TaskCard from "./components/TaskCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Set up React & Vite Architecture",
      description: "Scaffold the TaskFlow workspace and break the UI into modular components.",
      priority: "High"
    }
  ]);

  // Immutable state update passed down to AddTaskForm
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content" id="board">
        <h1 className="page-heading">Active Tasks ({tasks.length})</h1>

        <AddTaskForm onAddTask={handleAddTask} />

        <section className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              description={task.description}
              priority={task.priority}
            />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
```

### Step 4: Add Form Styles to `src/App.css`

```css
.task-form {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  display: grid;
  gap: 16px;
}

.task-form h2 {
  font-size: 1.2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
}

.form-group input,
.form-group select {
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
}

.form-error {
  color: #dc2626;
  font-size: 0.85rem;
  font-weight: 500;
}

.submit-btn {
  justify-self: start;
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.submit-btn:hover {
  background-color: #1d4ed8;
}
```

Test it in your browser: try submitting an empty title to see your validation error, then add a valid task and watch the counter and grid update immediately!

## Up Next: Dynamic Lists, Conditional Rendering & Component Composition

Next, we learn how to render dynamic lists cleanly with keys, build conditional UI states (empty states, filters, badges), and compose flexible wrapper elements.
