---
title: "Modern ES6+ JavaScript & Asynchronous Programming (Day 6)"
date: 2026-11-29
summary: "Master modern ES6+ JavaScript features, non-mutating array methods (map, filter, reduce), Promises, async/await, and the Fetch API. Build an interactive Quotes Generator app."
image: /blog/modern-es6-async-fetch.jpg
tags: JavaScript, ES6, Async/Await, Promises, Fetch API, Web Development, Beginner
---

Modern frameworks like React and Node.js are not built on 2010-era JavaScript. They lean on **ES6+ syntax** every single day, and they depend on **asynchronous programming** to fetch data without freezing the browser. If you want to read a production codebase without translating it line by line in your head, today is the bridge.

This is Day 6 of the web development series. If you are just joining, start with the [complete HTML guide](/blog/complete-html-guide-beginner-to-advanced), continue with [semantic HTML and accessible forms](/blog/semantic-html-forms-accessibility), then [CSS fundamentals](/blog/css-fundamentals-selectors-colors-box-model), [responsive layouts with Flexbox and Grid](/blog/modern-responsive-layouts-flexbox-css-grid) and [JavaScript fundamentals with DOM manipulation](/blog/javascript-fundamentals-dom-manipulation).

Yesterday you built a working To-Do list with `querySelector`, `addEventListener` and `textContent`. That app was fast because everything happened instantly on the page. Today you will add the two missing pieces: cleaner syntax, and the ability to talk to a server over the network.

![Modern ES6 JavaScript, async/await, Promises, and Fetch API overview](/blog/modern-es6-async-fetch.jpg)

## Table of contents

- [1. ES6+ productivity features](#1-es6-productivity-features)
- [2. Functional array processing](#2-functional-array-processing)
- [3. Promises and the event loop](#3-promises-and-the-event-loop)
- [4. Fetching data with the Fetch API](#4-fetching-data-with-the-fetch-api)
- [Hands-on: build an async Quotes Generator](#hands-on-build-an-async-quotes-generator)
- [How the Quotes app works](#how-the-quotes-app-works)
- [Common beginner mistakes](#common-beginner-mistakes)
- [Debug async code in DevTools](#debug-async-code-in-devtools)
- [Quick checklist](#quick-checklist)
- [Conclusion and next steps](#conclusion-and-next-steps)

## 1. ES6+ Productivity Features

ES6 (ECMAScript 2015) and the yearly releases after it introduced shorter syntax that removes boilerplate. None of it is cosmetic: less code means fewer places for a bug to hide, and every React component you open later will use these patterns.

### Arrow functions and default parameters

An arrow function (`=>`) is a shorter way to write a function. A **default parameter** stops `undefined` from leaking into your strings when an argument is missing.

```javascript
// Traditional function
function greet(name) {
  return "Hello, " + (name || "Guest") + "!";
}

// Modern ES6+ arrow function + default parameter + template literal
const greetUser = (name = "Guest") => `Hello, ${name}!`;

console.log(greetUser());         // "Hello, Guest!"
console.log(greetUser("Natesh")); // "Hello, Natesh"
```

Two syntax rules worth memorising:

- A single expression after `=>` is returned automatically. Add braces and you must write `return` yourself.
- One parameter needs no parentheses. Two or more do: `(a, b) => a + b`.

There is one behavioural difference that matters later. A traditional function gets its own `this`; an arrow function keeps the `this` of the surrounding scope. That is why arrow functions are perfect for callbacks and event handlers inside a class or object, and why you should not use one as a method that needs its own `this`.

```javascript
const counter = {
  count: 0,
  start() {
    setInterval(() => {
      this.count += 1; // `this` is still the counter object
      console.log(this.count);
    }, 1000);
  },
};
```

Replace that arrow with `function () {}` and `this` becomes the timer, so `this.count` turns into `NaN`. This is a real bug you will meet in interviews and in production.

### Template literals

Wrap a string in backticks and embed any expression with `${}`. Multi-line strings stop needing `\n` and `+`.

```javascript
const product = { name: "USB-C Hub", price: 35 };
const label = `${product.name} costs $${product.price}`;

const receipt = `
  Order summary
  -------------
  Item:  ${product.name}
  Total: $${product.price}
`;
```

Template literals also keep indentation, which makes generated HTML and SQL readable. Just remember that the whitespace you type is the whitespace you get.

### Array and object destructuring

Destructuring unpacks values into named variables in one line. It is the syntax behind almost every `import` and every React prop signature.

```javascript
// Object destructuring
const user = { id: 101, username: "dev_alex", role: "Frontend" };
const { username, role } = user;
console.log(`${username} works in ${role}`); // "dev_alex works in Frontend"

// Rename while destructuring
const { username: handle } = user;

// Default value when the property is missing
const { country = "India" } = user;

// Array destructuring, by position
const coordinates = [11.0168, 76.9558];
const [latitude, longitude] = coordinates;

// Skip an item with an empty slot
const [, second] = ["a", "b", "c"];
```

You can also destructure inside a function signature, which is how most API handlers are written:

```javascript
const renderCard = ({ title, price, inStock = false }) => {
  return `${title} — $${price}${inStock ? "" : " (out of stock)"}`;
};
```

### Spread and rest operators

Both use three dots (`...`). Where they appear decides what they do.

- **Spread** expands an array or object into individual values. Use it to copy or merge **without mutating** the original.
- **Rest** collects many values into one array. Use it in function parameters or on the left side of a destructuring assignment.

```javascript
// Spread: safely clone and update an object (crucial for React state)
const baseConfig = { theme: "light", notifications: true };
const updatedConfig = { ...baseConfig, theme: "dark" };
// baseConfig is untouched: { theme: "light", notifications: true }

// Spread: copy an array before changing it
const original = [3, 1, 2];
const ascending = [...original].sort((a, b) => a - b);

// Rest: accept any number of arguments
const sumAll = (...numbers) => numbers.reduce((total, num) => total + num, 0);
console.log(sumAll(10, 20, 30)); // 60

// Rest: grab the first item and keep the remainder
const [first, ...others] = ["a", "b", "c"];
```

A spread copy is **shallow**. Nested objects are still shared by reference, which is why deeply nested state updates need one spread per level.

### Optional chaining and nullish coalescing

Two ES2020 additions save you from the classic `Cannot read properties of undefined` crash.

```javascript
const order = { customer: { name: "Asha" }, total: 0 };

// Optional chaining: stop and return undefined instead of throwing
const city = order.customer?.address?.city; // undefined, no crash

// Nullish coalescing: fall back only for null or undefined
const total = order.total ?? 99;  // 0   (0 is a real value)
const count = order.count ?? 0;   // 0   (because count is undefined)
```

`??` is not the same as `||`. With `||`, a valid `0`, `""` or `false` is treated as missing. Use `??` whenever zero or an empty string is a legitimate value.

### Modules: import and export

Modern JavaScript splits code into files. The browser and Node.js both understand this syntax natively now.

```javascript
// math.js
export const add = (a, b) => a + b;
export default function multiply(a, b) {
  return a * b;
}

// app.js
import multiply, { add } from "./math.js";
```

In the browser, the entry file must be loaded as a module: `<script type="module" src="app.js"></script>`. Modules are deferred by default, they have their own scope, and they run in strict mode. If you skip `type="module"`, `import` throws a syntax error.

## 2. Functional Array Processing

In modern JavaScript, especially when you work with React state, avoid mutating arrays with `.push()` or `.splice()`. Instead use **higher-order array methods**: functions that take a function and return a brand-new array or value.

| Method | Purpose | Returns |
| :--- | :--- | :--- |
| `.map()` | Transforms every item in an array. | A new array of the same length. |
| `.filter()` | Keeps only items that pass a condition. | A new, often shorter array. |
| `.find()` | Locates the first item matching a condition. | The matching item, or `undefined`. |
| `.reduce()` | Boils an entire array down to a single value. | A single value of any type. |
| `.some()` | Checks whether at least one item passes. | `true` or `false`. |
| `.every()` | Checks whether all items pass. | `true` or `false`. |

### Example: transforming product data

```javascript
const products = [
  { id: 1, name: "Mechanical Keyboard", price: 80, inStock: true },
  { id: 2, name: "USB-C Hub", price: 35, inStock: false },
  { id: 3, name: "4K Monitor", price: 320, inStock: true },
];

// 1. filter() — get only available products
const available = products.filter((item) => item.inStock);

// 2. map() — extract just the product names
const productNames = available.map((item) => item.name);
// ["Mechanical Keyboard", "4K Monitor"]

// 3. find() — locate a specific product by id
const monitor = products.find((item) => item.id === 3);

// 4. reduce() — total value of in-stock items
const totalValue = available.reduce((sum, item) => sum + item.price, 0);
console.log(`Total In-Stock Value: $${totalValue}`); // $400
```

Notice the shape of the callbacks. `filter`, `find`, `some` and `every` return a **boolean**. `map` returns a **new value**. `reduce` returns an **accumulator**, and the second argument is its starting value.

### reduce is more than a sum

`reduce` can build any shape: an object, a lookup table, a grouped list.

```javascript
const orders = [
  { id: "A1", status: "paid", total: 120 },
  { id: "A2", status: "pending", total: 80 },
  { id: "A3", status: "paid", total: 45 },
];

// Group orders by status
const byStatus = orders.reduce((groups, order) => {
  const list = groups[order.status] ?? [];
  return { ...groups, [order.status]: [...list, order] };
}, {});

// Sum only the paid ones
const paidTotal = orders
  .filter((order) => order.status === "paid")
  .reduce((sum, order) => sum + order.total, 0);
```

The `?? []` and `{ ...groups }` pattern keeps every step immutable. That is exactly what a React reducer or a `setState` call expects.

### Watch out for the methods that mutate

These four change the original array in place: `push`, `pop`, `splice`, `sort` and `reverse`. They are not wrong, but they are dangerous when the array is shared state.

```javascript
const scores = [10, 2, 33];

scores.sort();               // ["10", "2", "33"] as strings, and mutates
const safe = [...scores].sort((a, b) => a - b); // [2, 10, 33], original untouched

// Modern alternative (ES2023): returns a copy
const alsoSafe = scores.toSorted((a, b) => a - b);
```

Two traps live in that snippet. First, the default `sort()` converts values to strings, so `10` sorts before `2`. Always pass a comparator for numbers. Second, `sort()` mutates, so copy first or use `toSorted()`.

### Chaining reads like a sentence

Because each method returns a new array, you can chain them. Keep chains short: if you need more than three steps or a comment per line, extract a named helper.

```javascript
const cheapInStockNames = products
  .filter((p) => p.inStock)
  .filter((p) => p.price < 200)
  .map((p) => p.name.toUpperCase());
```

## 3. Promises and the Event Loop

JavaScript is **single-threaded**. It runs one task at a time on one call stack. If a network request blocked that stack for three seconds, the page would freeze: no clicks, no scrolling, no typing.

The **event loop** is the mechanism that prevents this. Slow work such as network requests, timers and file reads is handed to the browser or to Node.js. When the work finishes, its callback is queued, and the event loop runs it as soon as the call stack is empty.

### From callbacks to Promises to async/await

1. **Callbacks (the old way).** Functions passed into functions. Nest a few and you get unreadable "callback hell" where errors are easy to lose.
2. **Promises (ES6).** An object representing a future value. It either **resolves** with a value or **rejects** with an error. You chain `.then()` and `.catch()`.
3. **async/await (ES2017).** Syntax that lets you write Promise-based code top to bottom, looking synchronous while staying asynchronous.

A Promise has exactly three states, and it settles only once:

| State | Meaning |
| :--- | :--- |
| pending | Still waiting. |
| fulfilled | Finished successfully with a value. |
| rejected | Finished with an error. |

### Creating and consuming a Promise

```javascript
const simulateDelay = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

simulateDelay(1500)
  .then(() => console.log("Finished after 1.5s"))
  .catch((error) => console.error("Failed:", error))
  .finally(() => console.log("Cleanup always runs"));
```

`finally` runs for both success and failure, which makes it the right place to hide a spinner.

### async/await

Mark a function `async` and it always returns a Promise. Inside it, `await` pauses **that function only** until the Promise settles. The rest of the page keeps running.

```javascript
const runTask = async () => {
  console.log("1. Starting task...");
  await simulateDelay(1500); // pauses this function, not the browser
  console.log("2. Task complete after 1.5 seconds!");
};

runTask();
console.log("3. This line runs immediately");
```

The output order is `1`, `3`, `2`. That is the whole point: the long wait does not block anything else.

### Handle errors with try/catch

A rejected Promise inside `async` code behaves like a thrown error. Wrap the `await` in `try/catch` and you handle both network failures and your own validation errors in one place.

```javascript
const loadUser = async (id) => {
  try {
    const user = await fetchUser(id);
    return user;
  } catch (error) {
    console.error("Could not load user:", error.message);
    return null;
  }
};
```

Do not leave an `async` call unhandled. A rejected Promise with no `catch` becomes an "Unhandled promise rejection" in the console, and in Node.js it can terminate the process.

### Run work in parallel with Promise.all

`await` one call after another runs them **sequentially**. If three independent requests each take 500 ms, that is 1500 ms wasted. Start them together and await the group.

```javascript
// Sequential: about 1500 ms
const user = await getUser();
const posts = await getPosts();
const alerts = await getAlerts();

// Parallel: about 500 ms
const [userData, postData, alertData] = await Promise.all([
  getUser(),
  getPosts(),
  getAlerts(),
]);
```

`Promise.all` rejects as soon as **any** promise rejects. When one failure should not cancel the rest, use `Promise.allSettled`, which always resolves with a status per item.

```javascript
const results = await Promise.allSettled([getUser(), getPosts()]);
const failed = results.filter((r) => r.status === "rejected");
```

### Microtasks run before timers

This output order trips up almost everyone the first time:

```javascript
console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve().then(() => console.log("3"));

console.log("4");

// 1, 4, 3, 2
```

Synchronous code runs first, so `1` and `4` print. Promise callbacks are **microtasks** and drain before the next timer, so `3` prints before `2`. You rarely need this in daily work, but it explains why a `setTimeout(..., 0)` does not run "immediately".

## 4. Fetching Data with the Fetch API

`fetch()` is built into the browser. It takes a URL and an options object, and it returns a Promise that resolves to a `Response`.

The most common beginner bug is assuming `fetch` rejects on a 404. It does not. `fetch` rejects only on a **network failure**, such as no connection or a blocked request. A 404 or 500 is still a successful HTTP exchange, so you must check `response.ok` yourself.

```javascript
const fetchUserData = async (userId) => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );

    // fetch() only rejects on network failure, so check the status manually
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json(); // parse the JSON body
    const { name, email } = data;       // ES6 destructuring
    console.log(`User: ${name} (${email})`);
    return data;
  } catch (error) {
    console.error("Failed to fetch user:", error.message);
    return null;
  }
};

fetchUserData(1);
```

`response.json()` is itself asynchronous, so it needs its own `await`. Calling `.json()` twice throws, because the body stream can only be read once.

### Sending data with POST

```javascript
const createPost = async (payload) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};
```

For JSON APIs, always set `Content-Type: application/json` and always `JSON.stringify` the body. Sending a plain object produces `[object Object]` on the server.

### Timeouts with AbortController

A request can hang for a long time on a bad mobile connection. Modern browsers support `AbortSignal.timeout`, which cancels the request after a set number of milliseconds.

```javascript
const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
```

For older browsers, create the controller manually:

```javascript
const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 8000);

try {
  const response = await fetch(url, { signal: controller.signal });
  return await response.json();
} finally {
  clearTimeout(timer);
}
```

The abort surfaces as a rejected Promise, so it lands in the same `catch` as any other failure.

## Hands-On: Build an Async Quotes Generator

You will build a small app that fetches a random quote from a public REST API, shows a loading state while it waits, and recovers gracefully when the request fails.

### Step 1: The HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Async Quotes Generator</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <main class="quote-card">
    <h1>Daily Inspiration</h1>

    <div id="quote-container" class="quote-box">
      <p id="quote-text" class="quote-text">Click the button to load a quote.</p>
      <span id="quote-author" class="quote-author"></span>
    </div>

    <p id="error-message" class="error-message hidden" role="alert"></p>
    <p id="status" class="status" role="status" aria-live="polite"></p>

    <button id="new-quote-btn" class="btn" type="button">Get New Quote</button>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

Two attributes do the accessibility work for free. `role="alert"` makes the error announcement immediate. `role="status"` with `aria-live="polite"` announces the loading state without interrupting the user.

### Step 2: The CSS

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f1f5f9;
  color: #0f172a;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.quote-card {
  width: 100%;
  max-width: 520px;
  background-color: #ffffff;
  padding: 32px;
  border-radius: 14px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
}

h1 {
  font-size: 1.4rem;
  color: #2563eb;
  margin-bottom: 24px;
}

.quote-box {
  min-height: 100px;
  margin-bottom: 24px;
}

.quote-text {
  font-size: 1.2rem;
  line-height: 1.6;
  color: #1e293b;
  margin-bottom: 12px;
}

.quote-author {
  display: block;
  font-size: 0.95rem;
  font-weight: 600;
  color: #64748b;
}

.error-message {
  color: #dc2626;
  font-size: 0.9rem;
  margin-bottom: 16px;
}

.status {
  min-height: 1.2em;
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 8px;
}

.hidden {
  display: none;
}

.btn {
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.btn:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}

.btn:disabled {
  background-color: #94a3b8;
  cursor: not-allowed;
}
```

The `min-height` on the quote box stops the card from jumping when the text length changes. The `:disabled` style is not decoration: it tells the user why clicking again does nothing.

### Step 3: The JavaScript

```javascript
const API_URL = "https://dummyjson.com/quotes/random";

const quoteTextEl = document.querySelector("#quote-text");
const quoteAuthorEl = document.querySelector("#quote-author");
const errorEl = document.querySelector("#error-message");
const statusEl = document.querySelector("#status");
const newQuoteBtn = document.querySelector("#new-quote-btn");

// Toggle the UI into and out of its loading state
const setLoadingState = (isLoading) => {
  newQuoteBtn.disabled = isLoading;
  newQuoteBtn.textContent = isLoading ? "Fetching..." : "Get New Quote";
  statusEl.textContent = isLoading ? "Loading a new quote" : "";

  if (isLoading) {
    quoteTextEl.textContent = "Loading inspiration...";
    quoteAuthorEl.textContent = "";
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
  }
};

// Fetch and render one random quote
const getRandomQuote = async () => {
  setLoadingState(true);

  try {
    const response = await fetch(API_URL, {
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`Unable to fetch quote (status ${response.status})`);
    }

    const data = await response.json();

    // ES6 object destructuring
    const { quote, author } = data;

    quoteTextEl.textContent = `"${quote}"`;
    quoteAuthorEl.textContent = `— ${author}`;
  } catch (error) {
    quoteTextEl.textContent = "";
    quoteAuthorEl.textContent = "";
    errorEl.textContent = `Oops! ${error.message}. Please try again.`;
    errorEl.classList.remove("hidden");
  } finally {
    setLoadingState(false);
  }
};

// Event listener and initial load
newQuoteBtn.addEventListener("click", getRandomQuote);
getRandomQuote();
```

Open `index.html` in the browser. You should see a quote on load, a disabled button for a fraction of a second, and a new quote on every click.

### Step 4: Test it like a user

Happy paths are easy. Break it on purpose:

1. Open DevTools, go to the Network tab, and set throttling to **Slow 3G**. Confirm the button disables and the loading text appears.
2. Set the network to **Offline** and click again. Confirm the error message appears and the button re-enables.
3. Tab to the button and press Enter. It should behave exactly like a click.
4. Run a Lighthouse audit. The page should pass the basic accessibility checks.

## How the Quotes App Works

The flow is a single round trip through the event loop:

1. The click handler calls `getRandomQuote`, which is `async`.
2. `setLoadingState(true)` updates the DOM synchronously: disabled button, loading text, cleared error.
3. `fetch` starts the network request and returns a Promise. The `await` pauses the function, and the browser stays responsive.
4. When the response arrives, `response.ok` is checked. A bad status throws.
5. `response.json()` awaits the body parse, then destructuring pulls out `quote` and `author`.
6. The DOM is updated with `textContent`, which treats the text as text, never as HTML.
7. `finally` runs on both paths, so the button can never stay stuck in the disabled state.

That last point is the most important pattern in the whole lesson. **Every loading state needs a guaranteed exit.** Put it in `finally`, not at the end of `try`.

## Common Beginner Mistakes

| Mistake | Why it hurts | Fix |
| :--- | :--- | :--- |
| Using `innerHTML` for API text | A quote containing markup or a script tag becomes live HTML. | Use `textContent`. |
| Assuming `fetch` rejects on 404 | The success branch runs with an error page body. | Check `response.ok` and throw. |
| Forgetting `await` before `.json()` | You get a Promise, not the data. | `const data = await response.json()`. |
| Awaiting independent calls in sequence | The page waits three times as long. | Use `Promise.all`. |
| No `catch` on an async call | Silent failure plus an unhandled rejection warning. | Wrap in `try/catch`. |
| Sorting state in place | The original array changes and React misses the update. | Copy first, or use `toSorted`. |
| Leaving the button enabled while loading | Double clicks fire duplicate requests. | Disable it and restore it in `finally`. |

## Debug async code in DevTools

- **Network tab.** Filter by Fetch/XHR to see every request, its status, and the exact JSON response. If the UI shows nothing, check here first.
- **Console.** An unhandled rejection is printed with a stack trace that points at the `await` that failed.
- **Breakpoints.** Add `debugger;` inside the `try` block, then step over each `await` to watch the values arrive.
- **Sources tab.** Enable "Pause on caught exceptions" when a `catch` block hides the real error.
- **Application tab.** Confirm you are not looking at a cached response from a previous run.

## Quick Checklist

- Arrow functions used for callbacks, regular functions for methods that need their own `this`.
- Template literals instead of string concatenation.
- Destructuring used for function parameters and API responses.
- Spread used to copy before modifying objects and arrays.
- `filter`, `map`, `find` and `reduce` instead of manual loops with `push`.
- `response.ok` checked before reading the body.
- Every `await` that can fail sits inside `try/catch`.
- Independent requests run with `Promise.all`.
- Loading state restored in `finally`.
- User-visible text inserted with `textContent`.
- The Console shows no errors after a success, a 404 and an offline attempt.

## Conclusion and Next Steps

You now have the two skills that separate "I know JavaScript" from "I can read a React codebase". ES6+ syntax removes boilerplate, functional array methods keep data transformations predictable and immutable, and Promises with `async/await` let you talk to a server without ever freezing the page.

Your action items:

1. Rebuild the Quotes Generator from memory, without copying the code.
2. Add a "Copy quote" button that writes the quote and author to the clipboard.
3. Add a `<select>` for categories and pass the choice to the API as a query string.
4. Show a skeleton placeholder instead of the word "Loading".
5. Handle the offline case with a friendly message plus a retry button.
6. Run a Lighthouse audit and fix anything it flags.

If the syntax still feels unfamiliar, re-read [JavaScript fundamentals and DOM manipulation](/blog/javascript-fundamentals-dom-manipulation) and type the examples by hand rather than pasting them. Muscle memory beats rereading.

**Tomorrow we start Phase 2 by setting up a professional developer workflow with Git and GitHub** — repositories, commits, branches, pull requests and the habits that keep a project recoverable. Everything you build from here on will live in version control, including this quotes app.
