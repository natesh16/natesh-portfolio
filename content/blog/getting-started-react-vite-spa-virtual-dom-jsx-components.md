---
title: "Getting Started with React & Vite: SPA, Virtual DOM, JSX & Components"
date: 2026-12-12
summary: "Learn React and Vite by building a TaskFlow application. Understand SPA architecture, Virtual DOM reconciliation, JSX syntax, functional components, project structure, and Vite HMR."
image: /blog/react-vite-spa-virtual-dom.jpg
tags: React, Vite, JavaScript, JSX, SPA, Virtual DOM, Frontend Development, Tutorial
---

**Level:** Intermediate · **Stack:** React, Vite, JavaScript, JSX, CSS

Building complex user interfaces with Vanilla JavaScript works well for small applications. However, as an application grows to include dozens of cards, forms, navigation menus, and real-time updates, manually managing DOM elements becomes difficult.

**React** solves this problem by allowing developers to divide interfaces into reusable, independent components. **Vite** provides a fast development environment with modern tooling, optimized builds, and Hot Module Replacement.

In this tutorial, we will understand the foundations of React and use Vite to build the initial interface of a task management application called **TaskFlow**.

![React and Vite Single Page Application architecture, Virtual DOM diffing, and targeted DOM patching](/blog/react-vite-spa-virtual-dom.jpg)

## Learning Objectives

By the end of this tutorial, you will understand:

- How Single Page Applications (SPAs) work.
- What the Virtual DOM is and how React reconciles UI changes.
- How to create a React project using Vite.
- How Vite's development server and HMR work.
- JSX syntax rules and JavaScript expressions.
- How to create and organize functional components.
- How to assemble reusable components into an application.

## 1. Understanding the Modern React Paradigm: SPAs

Traditional multi-page websites often request a new HTML document from the server when users navigate between pages. This can cause full-page reloads and interrupt the user experience.

React applications commonly use the **Single Page Application (SPA)** architecture.

An SPA initially loads an HTML document. JavaScript then manages the interface and updates the displayed content as users interact with the application.

### How an SPA works

1. The browser requests the application.
2. The server returns the initial HTML, CSS, and JavaScript assets.
3. React initializes and renders the application.
4. User interactions trigger updates to the interface.
5. Client-side routing can change the displayed page without requesting a completely new HTML document.

**Important:** React does not automatically provide a complete routing system. Libraries such as React Router can handle client-side navigation.

### Traditional Website vs SPA

| Feature | Traditional Multi-Page Website | Single Page Application |
| --- | --- | --- |
| **Navigation** | Often requests a new document | Can update content client-side |
| **Page loading** | Full document navigation | Initial application load |
| **UI updates** | Server-rendered pages or partial updates | React manages component updates |
| **User experience** | May involve full-page reloads | Can provide smoother transitions |
| **Routing** | Commonly server-based | Commonly client-side |

## 2. Understanding the Virtual DOM

The **Virtual DOM** is a conceptual representation of the UI that React uses to manage updates.

Instead of requiring developers to manually find and modify individual browser DOM elements, React allows developers to describe what the UI should look like. React then manages the changes needed to bring the browser DOM in line with that description.

### How React Reconciliation Works

**1. Render**

When a component renders, React creates a representation of the UI based on its current props and state.

**2. Compare**

When the component renders again, React compares the new result with the previous one. This process is part of reconciliation.

**3. Commit**

React applies the necessary changes to the host environment. In a browser application, this includes updating the actual DOM where required.

### Example

Imagine a TaskFlow dashboard containing:

- A navigation bar
- A task list
- A notification counter
- A footer

When a task changes, React can update the affected parts of the interface without requiring the developer to manually rebuild the entire page.

**Remember:** The Virtual DOM is not automatically faster than every direct DOM operation. React's reconciliation system helps manage complex UI updates predictably and efficiently.

## 3. Lightning-Fast Development with Vite

Before creating components, we need a development environment.

**Vite** is a modern frontend build tool that provides a development server and production build process.

It uses native ES modules during development and performs optimized bundling for production.

![TaskFlow React and Vite development workflow, project structure, and modular components](/blog/react-vite-taskflow-workflow.jpg)

### Why Choose Vite?

- **Fast startup:** Starts the development server quickly.
- **Hot Module Replacement (HMR):** Applies supported code changes without requiring a full page reload.
- **Optimized production builds:** Generates optimized assets for deployment.
- **Modern JavaScript support:** Works with ES modules and modern frontend frameworks.
- **React integration:** Supports React through its official plugin.

### Step 1: Create a React Project

Open your terminal and run:

```bash
npm create vite@latest taskflow-app -- --template react
```

Navigate into the project:

```bash
cd taskflow-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will display a local development URL in the terminal, commonly:

```text
http://localhost:5173/
```

Open that URL in your browser to view your application.

### Step 2: Understand Hot Module Replacement (HMR)

HMR allows Vite to update changed modules in the browser during development.

For example:

1. Open `App.jsx`.
2. Change a heading or component.
3. Save the file.
4. Vite detects the change.
5. The browser receives the updated module.

Where supported, HMR preserves application state rather than resetting the entire page.

This makes the development process faster and more convenient.

## 4. Understanding the Vite Project Structure

After scaffolding the project, you will find a structure similar to this:

```text
taskflow-app/
├── public/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── assets/
    ├── components/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── index.css
```

### Important Files

| File | Responsibility |
| --- | --- |
| `index.html` | Initial HTML document and React mounting element |
| `package.json` | Dependencies and project scripts |
| `vite.config.js` | Vite configuration and plugin setup |
| `main.jsx` | Entry point that mounts React |
| `App.jsx` | Root application component |
| `App.css` | Application-specific styles |
| `index.css` | Global styles |
| `components/` | Reusable interface components |

### Understanding the React Entry Point

Open `src/main.jsx`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Here is what happens:

- `createRoot()` creates a React root for the application.
- `document.getElementById("root")` identifies the HTML element where React will render.
- `<App />` renders the root application component.
- `StrictMode` helps identify potential problems during development.

The corresponding HTML element is inside `index.html`:

```html
<div id="root"></div>
```

This is where React mounts the application.

## 5. JSX Syntax Regulations

React uses **JSX (JavaScript XML)**, a syntax extension that allows developers to write HTML-like markup inside JavaScript.

JSX makes component code easier to read and maintain. Build tools transform JSX into JavaScript that React can execute.

### Essential JSX Rules

| Rule | Incorrect JSX | Correct JSX |
| --- | --- | --- |
| **Single parent** | Two sibling elements returned directly | Wrap elements in a parent or Fragment |
| **Close all tags** | `<input>` | `<input />` |
| **Use `className`** | `class="card"` | `className="card"` |
| **JavaScript expressions** | `<p>2 + 2</p>` | `<p>{2 + 2}</p>` |
| **JavaScript conditionals** | HTML-style conditional syntax | Use expressions such as ternaries |
| **Event handlers** | `onclick="..."` | `onClick={...}` |

### Rule 1: Return a Single Parent Element

A component must return one JSX element. Use a parent element or React Fragment.

```jsx
const UserGreeting = () => {
  return (
    <>
      <h2>Welcome back!</h2>
      <p>You have three tasks today.</p>
    </>
  );
};
```

Fragments group elements without introducing an extra DOM element.

### Rule 2: Close Every Element

JSX requires elements to be properly closed.

```jsx
const ProfileForm = () => {
  return (
    <div>
      <input type="text" placeholder="Enter your name" />
      <br />
      <img src="/profile.png" alt="User profile" />
    </div>
  );
};
```

### Rule 3: Use `className` Instead of `class`

```jsx
const Welcome = () => {
  return (
    <div className="welcome-card">
      <h2>Welcome to TaskFlow</h2>
    </div>
  );
};
```

### Rule 4: Embed JavaScript Expressions with Curly Braces

Curly braces allow JavaScript expressions inside JSX.

```jsx
const UserGreeting = () => {
  const userName = "Alex";
  const taskCount = 3;

  return (
    <div>
      <h2>Welcome back, {userName}!</h2>
      <p>You have {taskCount} tasks scheduled for today.</p>
      <p>Next task number: {taskCount + 1}</p>
    </div>
  );
};
```

### Rule 5: Use `htmlFor` and JavaScript Style Objects

Some JSX attributes use different names from HTML.

```jsx
const TaskInput = () => {
  return (
    <div>
      <label htmlFor="task-name">Task name</label>
      <input id="task-name" type="text" />

      <p style={{ color: "blue", fontSize: "16px" }}>
        Create a new task
      </p>
    </div>
  );
};
```

## 6. Building Modular Functional Components

A React component is a reusable unit of UI. Modern React applications commonly use **functional components**, which are JavaScript functions that return JSX.

Component names must start with an uppercase letter.

For example:

- `TaskCard` — valid component name.
- `Navbar` — valid component name.
- `taskCard` — not recognized as a custom React component when used as a JSX tag.

### Why Use Components?

Imagine building a dashboard with 30 task cards.

Without reusable components, you may repeat the same HTML structure many times.

With React, you create one `TaskCard` component and reuse it wherever required.

### Example: StatusBadge Component

Create a folder:

```bash
mkdir src/components
```

Create `src/components/StatusBadge.jsx`:

```jsx
const StatusBadge = () => {
  return (
    <span className="badge">
      In Progress
    </span>
  );
};

export default StatusBadge;
```

### Import and Reuse a Component

```jsx
import StatusBadge from "./components/StatusBadge";

function App() {
  return (
    <main>
      <h1>My Tasks</h1>
      <StatusBadge />
      <StatusBadge />
    </main>
  );
}

export default App;
```

The same component can be rendered multiple times.

In the next lesson, we will make reusable components display different information using **Props**.

## 7. Hands-On Exercise: Build the TaskFlow App

Now let's apply what we have learned.

We will create a simple task management interface called **TaskFlow** using three reusable components:

1. `Navbar`
2. `TaskCard`
3. `Footer`

The goal is to understand component organization and composition, not to build a fully interactive task manager yet.

### Step 1: Create the Components Folder

Inside the `src` directory:

```bash
mkdir src/components
```

### Step 2: Create the Navbar Component

Create `src/components/Navbar.jsx`:

```jsx
const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-brand">TaskFlow</div>

      <nav className="navbar-links" aria-label="Main navigation">
        <a href="#board">Board</a>
        <a href="#projects">Projects</a>
        <a href="#settings">Settings</a>
      </nav>
    </header>
  );
};

export default Navbar;
```

The Navbar contains the application brand and navigation links.

### Step 3: Create the TaskCard Component

Create `src/components/TaskCard.jsx`:

```jsx
const TaskCard = () => {
  return (
    <article className="task-card">
      <span className="task-badge">High Priority</span>

      <h3 className="task-title">
        Set up React & Vite Architecture
      </h3>

      <p className="task-desc">
        Scaffold the TaskFlow workspace and break the UI
        into modular functional components.
      </p>
    </article>
  );
};

export default TaskCard;
```

The TaskCard represents one task in our dashboard.

### Step 4: Create the Footer Component

Create `src/components/Footer.jsx`:

```jsx
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        &copy; {currentYear} TaskFlow.
        Built with React & Vite.
      </p>
    </footer>
  );
};

export default Footer;
```

This component uses a JavaScript expression to display the current year.

### Step 5: Assemble the Application

Open `src/App.jsx`:

```jsx
import Navbar from "./components/Navbar";
import TaskCard from "./components/TaskCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content" id="board">
        <h1 className="page-heading">Active Tasks</h1>

        <section className="task-grid" aria-label="Active tasks">
          <TaskCard />
          <TaskCard />
          <TaskCard />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
```

Notice how the `App` component combines smaller components to create the complete page.

This is called **component composition**.

### Step 6: Add the Application Styling

Open `src/App.css`:

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f8fafc;
  color: #0f172a;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

.navbar-brand {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2563eb;
}

.navbar-links {
  display: flex;
  gap: 24px;
}

.navbar-links a {
  text-decoration: none;
  color: #475569;
  font-weight: 500;
}

.navbar-links a:hover {
  color: #2563eb;
}

.main-content {
  flex: 1;
  max-width: 1000px;
  width: 100%;
  margin: 40px auto;
  padding: 0 24px;
}

.page-heading {
  font-size: 1.75rem;
  margin-bottom: 24px;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.task-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
}

.task-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: #dbeafe;
  color: #1d4ed8;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 12px;
}

.task-title {
  font-size: 1.1rem;
  margin-bottom: 8px;
}

.task-desc {
  font-size: 0.9rem;
  color: #475569;
  line-height: 1.5;
}

.footer {
  text-align: center;
  padding: 20px;
  color: #64748b;
  font-size: 0.85rem;
  border-top: 1px solid #e2e8f0;
  background-color: #ffffff;
}

@media (max-width: 600px) {
  .navbar {
    padding: 16px;
    flex-direction: column;
    gap: 16px;
  }

  .navbar-links {
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .main-content {
    margin: 28px auto;
    padding: 0 16px;
  }
}
```

### Step 7: Add Global Styles

Open `src/index.css`:

```css
:root {
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}

body {
  min-width: 320px;
  min-height: 100vh;
}
```

### Step 8: Run and Test the Application

Run:

```bash
npm run dev
```

Open the development URL displayed in your terminal.

You should now see:

- A TaskFlow navigation bar.
- An Active Tasks heading.
- Three reusable task cards.
- A footer displaying the current year.

When you edit and save your component files, Vite's HMR will update the browser during development.

## 8. Common Beginner Mistakes

| Problem | Possible Cause | Solution |
| --- | --- | --- |
| **Component not rendering** | Incorrect component name | Use PascalCase |
| **Import error** | Incorrect file path | Verify the component path |
| **JSX syntax error** | Missing closing tag | Close every JSX element |
| **CSS not applying** | Stylesheet not imported | Check the CSS import |
| **Blank browser screen** | JavaScript runtime error | Check browser console |
| **HMR not updating** | Development server issue | Check terminal and restart Vite if necessary |

## 9. Key Concepts to Remember

| Concept | Meaning |
| --- | --- |
| **React** | JavaScript library for building user interfaces |
| **Vite** | Frontend development and build tool |
| **SPA** | Application architecture that can navigate without full document reloads |
| **Virtual DOM** | In-memory representation used by React during UI updates |
| **Reconciliation** | Process React uses to determine required UI changes |
| **JSX** | JavaScript syntax extension for describing UI |
| **Component** | Reusable unit of interface |
| **HMR** | Updates changed modules during development |
| **Component Composition** | Combining smaller components to build larger interfaces |

## 10. Practice Exercises

Complete these exercises before moving to the next lesson:

1. Create a new component named `ProfileCard`.
2. Display a username, job title, and profile description.
3. Create a `Header` component and import it into `App.jsx`.
4. Change the TaskFlow heading and observe HMR.
5. Create two additional reusable components.
6. Change the application layout to work on mobile screens.

## Up Next: React Props & State

We have created the initial TaskFlow interface using reusable functional components. However, all three task cards currently display identical static content.

In the next lesson, we will introduce **Props and State**.

You will learn how to:

- Pass data from parent components to child components using Props.
- Render different task information using reusable components.
- Manage changing data using React State.
- Respond to user interactions.
- Build a more dynamic TaskFlow dashboard.

**Next topic: React Props & State — Making Components Dynamic and Interactive.**
