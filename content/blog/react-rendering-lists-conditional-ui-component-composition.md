---
title: "Rendering Lists, Conditional UI & Component Composition in React: Complete Guide"
date: 2026-12-20
summary: "Master rendering dynamic lists with .map() and key props, conditional rendering patterns, props.children component composition, and derived state in React. Includes a hands-on TaskFlow filtering exercise."
image: /blog/react-lists-conditional-composition.jpg
tags: React, JavaScript, JSX, Component Composition, Conditional Rendering, Derived State, Frontend Development, Tutorial
---

**Level:** Intermediate · **Stack:** React, Vite, JavaScript, JSX, CSS

**Learning Objectives:** Render dynamic collections using array mapping with unique `key` props; create dynamic interfaces using conditional rendering patterns; design reusable wrapper components using `children`; and compute derived state cleanly without duplicating `useState` variables.

In [Props, State & Event Handling in React](/blog/react-props-state-usestate-controlled-inputs-lifting-state), we made TaskFlow interactive with `useState` and controlled inputs. Real-world applications rarely display a fixed number of items—lists grow, shrink, get filtered, and sometimes end up completely empty. Today, you will learn how to render dynamic collections reliably, adapt your UI to different states, and build flexible wrapper components using **Component Composition**.

![Rendering Lists, Conditional UI, Component Composition, and Derived State in React](/blog/react-lists-conditional-composition.jpg)

## 1. Iterating Arrays in JSX (`.map()` & `key` Props)

In React, you transform an array of data objects into an array of JSX elements using JavaScript's non-mutating **`.map()`** method.

```jsx
const TaskList = ({ tasks }) => {
  return (
    <section className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </section>
  );
};
```

> **Note:** `key` is a special React attribute used internally for reconciliation—it is **not** passed down as an ordinary prop inside `TaskCard`.

### Why Stable, Unique `key` Props Are Mandatory

React's Virtual DOM **reconciliation** algorithm uses the **`key`** prop to identify which items were added, updated, or removed between renders—allowing React to update only the changed parts of the DOM.

* **Do:** Use a unique, stable identifier from your data (like `task.id` or a database `_id`).
* **Avoid:** Using the array index (`index`) as a key whenever items can be **filtered**, **reordered**, or **deleted**. Shifting indexes confuses React and causes UI bugs such as mismatched checkbox states, lost input focus, and broken animations.

## 2. Conditional Rendering Patterns

Conditional rendering lets your component output different JSX depending on the current state or props. There are three clean patterns you will use constantly:

| Pattern | Syntax | Best Used For |
| :--- | :--- | :--- |
| **Ternary Operator** | `condition ? <A /> : <B />` | Switching between two distinct UI branches (e.g., list vs. empty state). |
| **Logical AND (`&&`)** | `condition && <Badge />` | Rendering an optional element only when a condition is true (e.g., error message, badge). |
| **Early Guard Return** | `if (isLoading) return <Spinner />;` | Exiting early for loading, error, or unauthorized states to keep main JSX clean. |

### Example: Combining Guard Returns & Ternaries

```jsx
const StatusBanner = ({ isLoading, error, taskCount }) => {
  // 1. Early guard return
  if (isLoading) return <p>Loading your workspace...</p>;

  return (
    <div className="status-banner">
      {/* 2. Short-circuit && */}
      {error && <p className="error-text">{error}</p>}

      {/* 3. Ternary expression */}
      {taskCount > 0 ? (
        <p>You have {taskCount} active tasks.</p>
      ) : (
        <p>All caught up! Take a break.</p>
      )}
    </div>
  );
};
```

> **Gotcha with `&&`:** Avoid writing `tasks.length && <TaskList />`. If `tasks.length` is `0`, React will literally render the number `0` on the screen. Always use an explicit boolean check: `tasks.length > 0 && <TaskList />`.

## 3. Component Composition with `props.children`

Instead of repeating the same border, padding, and shadow styles across every card, modal, or panel, use React's built-in **`children`** prop to create reusable **wrapper components**.

Anything placed *between* a component's opening and closing tags is automatically passed in as `props.children`.

```jsx
// src/components/Card.jsx
const Card = ({ children, className = "" }) => {
  return <div className={`ui-card ${className}`}>{children}</div>;
};

export default Card;
```

Now you can wrap *any* content—task details, a form, or an empty-state message—inside `<Card>`:

```jsx
<Card className="highlighted-card">
  <h3>Task Details</h3>
  <p>This content is passed via props.children.</p>
</Card>
```

## 4. Derived State Computations

A common beginner mistake is creating extra `useState` variables for data that can be calculated from existing state—such as storing `filteredTasks` or `completedCount` separately. Duplicated state quickly falls out of sync.

Instead, compute **derived state** directly during each render from your source state (`tasks` and `activeFilter`):

```jsx
const [tasks, setTasks] = useState(initialTasks);
const [activeFilter, setActiveFilter] = useState("all"); // "all" | "pending" | "completed"

// Derived values — computed on each render so they always stay in sync!
const completedCount = tasks.filter((t) => t.completed).length;
const pendingCount = tasks.length - completedCount;

const filteredTasks = tasks.filter((task) => {
  if (activeFilter === "pending") return !task.completed;
  if (activeFilter === "completed") return task.completed;
  return true; // "all"
});
```

## Hands-On Exercise: TaskFlow Filter Tabs, Empty States & Reusable `Card`

Upgrade your **TaskFlow** application to include:
1. A reusable **`Card`** wrapper component using `children`.
2. Interactive **All / Pending / Completed** filter tabs powered by derived state.
3. Clickable completion toggles on each task.
4. A clean **empty-state UI** when no tasks match the active filter.

### Step 1: Create the Reusable `Card` Wrapper (`src/components/Card.jsx`)

```jsx
const Card = ({ children, className = "" }) => {
  return <div className={`ui-card ${className}`}>{children}</div>;
};

export default Card;
```

### Step 2: Update `TaskCard` to Use `Card` & Completion Toggle (`src/components/TaskCard.jsx`)

```jsx
import Card from "./Card";

const TaskCard = ({ task, onToggleComplete }) => {
  const { id, title, description, priority, completed } = task;

  return (
    <Card className={`task-card ${completed ? "task-completed" : ""}`}>
      <div className="task-header">
        <span className="task-badge">{priority} Priority</span>
        <button
          type="button"
          className="status-toggle-btn"
          onClick={() => onToggleComplete(id)}
        >
          {completed ? "Completed ✓" : "Mark Done"}
        </button>
      </div>

      <h3 className="task-title">{title}</h3>
      <p className="task-desc">{description}</p>
    </Card>
  );
};

export default TaskCard;
```

### Step 3: Add Filter Tabs, Derived State & Empty State in `App.jsx` (`src/App.jsx`)

```jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import AddTaskForm from "./components/AddTaskForm";
import TaskCard from "./components/TaskCard";
import Card from "./components/Card";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Set up React & Vite Architecture",
      description: "Scaffold the TaskFlow workspace and break the UI into modular components.",
      priority: "High",
      completed: true
    },
    {
      id: 2,
      title: "Implement Filter Tabs",
      description: "Compute derived task lists for All, Pending, and Completed views.",
      priority: "Medium",
      completed: false
    }
  ]);

  const [activeFilter, setActiveFilter] = useState("all");

  // Add a new task (defaults to pending)
  const handleAddTask = (newTask) => {
    setTasks((prev) => [{ ...newTask, completed: false }, ...prev]);
  };

  // Toggle completed status immutably
  const handleToggleComplete = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Derived state: counts and filtered list
  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "pending") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content" id="board">
        <h1 className="page-heading">TaskFlow Board</h1>

        <AddTaskForm onAddTask={handleAddTask} />

        {/* Interactive Filter Tabs */}
        <div className="filter-tabs" role="tablist">
          {["all", "pending", "completed"].map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab}
              className={`filter-tab ${activeFilter === tab ? "active" : ""}`}
              onClick={() => setActiveFilter(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} ({counts[tab]})
            </button>
          ))}
        </div>

        {/* Conditional Rendering: Task Grid vs. Empty State */}
        {filteredTasks.length > 0 ? (
          <section className="task-grid">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
              />
            ))}
          </section>
        ) : (
          <Card className="empty-state">
            <h3>No {activeFilter !== "all" ? activeFilter : ""} tasks found</h3>
            <p>
              {activeFilter === "completed"
                ? "Complete a task to see it appear here."
                : "Add a new task above to get started!"}
            </p>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
```

### Step 4: Add Filter & Empty-State Styles (`src/App.css`)

```css
.ui-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
}

.filter-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filter-tab {
  background-color: #ffffff;
  color: #475569;
  border: 1px solid #cbd5e1;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-tab.active {
  background-color: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.status-toggle-btn {
  background-color: #f1f5f9;
  color: #334155;
  border: 1px solid #cbd5e1;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.task-completed {
  opacity: 0.7;
  background-color: #f8fafc;
}

.task-completed .task-title {
  text-decoration: line-through;
  color: #64748b;
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
  color: #64748b;
}

.empty-state h3 {
  color: #0f172a;
  margin-bottom: 8px;
}
```

## Up Next: Side Effects & Data Fetching with `useEffect`

Your application state updates cleanly in local UI memory. Next, we connect React to external asynchronous HTTP data sources using the `useEffect` hook.
