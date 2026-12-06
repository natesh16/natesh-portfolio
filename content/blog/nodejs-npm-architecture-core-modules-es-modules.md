---
title: "Introduction to Node.js & npm: Architecture, Core Modules & ES Modules Guide"
date: 2026-12-02
summary: "Learn how to run JavaScript outside the browser with Node.js and npm. Master the V8 event loop, core modules (fs, path, http), package.json, ES Modules, and build a Node.js JSON CLI tool."
image: /blog/nodejs-npm-architecture.jpg
tags: Node.js, npm, ES Modules, Backend, JavaScript, Web Development, Beginner
---

For years, JavaScript was trapped inside the web browser. **Node.js** changed that by letting the same language run on servers, laptops and cloud machines, which is what made full-stack JavaScript possible with a single language.

In this guide you will see what Node.js actually is under the hood, use its built-in system modules, manage packages with **npm**, and build a small command-line tool that reads and writes real files on disk.

If you are new to modern JavaScript syntax, read [Modern ES6+ JavaScript and Asynchronous Programming](/blog/modern-es6-javascript-async-await-fetch-api) first. Everything here assumes you are comfortable with `const`, arrow functions, destructuring and `async`/`await`.

![Node.js and npm architecture, core modules, and ES Modules overview](/blog/nodejs-npm-architecture.jpg)

## Table of contents

- [1. What Node.js actually is](#1-what-node-js-actually-is)
- [2. Architecture: why it handles so many connections](#2-architecture-why-it-handles-so-many-connections)
- [3. Install and verify](#3-install-and-verify)
- [4. Core system modules](#4-core-system-modules)
- [5. Dependency management with npm](#5-dependency-management-with-npm)
- [6. CommonJS vs ES Modules](#6-commonjs-vs-es-modules)
- [Hands-on: build a Node.js JSON CLI tool](#hands-on-build-a-node-js-json-cli-tool)
- [How the CLI works](#how-the-cli-works)
- [Extend the CLI](#extend-the-cli)
- [Common beginner mistakes](#common-beginner-mistakes)
- [Debug a Node.js script](#debug-a-node-js-script)
- [Quick checklist](#quick-checklist)
- [Conclusion and next steps](#conclusion-and-next-steps)

## 1. What Node.js actually is

Node.js is not a programming language and it is not a framework. It is a **JavaScript runtime environment**: a program that takes your `.js` file, executes it, and gives it access to things the browser never allowed, such as the file system, network sockets and environment variables.

Four pieces make up the runtime:

- **V8**, Google's JavaScript engine. It parses and compiles your code to machine code. It is the same engine inside Chrome, which is why the language behaviour is familiar.
- **libuv**, a C library that provides the event loop, the thread pool and cross-platform async I/O.
- **Node's own C++ and JavaScript bindings**, which expose operating-system features as modules like `fs`, `net` and `http`.
- **npm**, the package manager that ships with every Node.js installer.

The important consequence: it is the same language with a different set of globals. There is no `window` and no `document`, so DOM code will crash. Instead you get `process` for the running program, `Buffer` for raw binary data, and `globalThis` as the shared global object.

```javascript
// Browser: reads the page title
// document.title

// Node.js: reads the process
console.log(process.version);   // "v22.11.0"
console.log(process.platform);  // "win32", "linux", "darwin"
console.log(process.cwd());     // current working directory
```

## 2. Architecture: why it handles so many connections

Node.js runs your JavaScript on **one thread**. That sounds like a limitation, and for some workloads it is. For a typical API it is the reason a single process can hold thousands of open connections without a thread per user.

The trick is that almost nothing a web server does is actually CPU work. Reading a file, querying a database and calling another API all spend their time **waiting**. Node refuses to let a thread sit idle while it waits.

### The event loop and the thread pool

Your code runs on the main thread as one continuous loop:

1. Run the synchronous code in the current callback.
2. Hand slow work to the operating system or to libuv's thread pool.
3. When the work finishes, queue its callback.
4. When the stack is empty, run the next queued callback.

The thread pool is small by default, four threads on most machines, and it handles file system calls, DNS lookups, compression and some crypto. Network sockets are handled differently: the operating system itself reports readiness, so a thousand idle connections cost almost nothing.

```javascript
import fs from "node:fs";

// Blocking: the whole process waits here
const blocking = fs.readFileSync("./data.json", "utf-8");
console.log("After blocking read");

// Non-blocking: the process keeps working while the disk responds
fs.readFile("./data.json", "utf-8", (error, data) => {
  console.log("File arrived");
});
console.log("This prints first");
```

`readFileSync` is not a sin. It is correct at startup, in a build script, or in a CLI that has nothing else to do. It is a bug inside a request handler, because every other user waits behind it.

### Concurrency is not parallelism

Node gives you **concurrency**: many tasks in flight, interleaved by the event loop. It does not give you **parallelism** on the JavaScript side: only one piece of JavaScript executes at a time.

That distinction explains the classic failure mode. A request that loops over a million rows and does heavy math blocks every other request for its whole duration. There is no other thread to take over.

When you hit that wall, the answers are `worker_threads` for CPU work inside one process, `child_process` for external programs, or simply running several Node processes behind a load balancer.

Node is a great fit for JSON APIs, real-time apps, streaming and CLIs. It is a poor fit for long CPU-bound jobs unless you move that work off the main thread.

## 3. Install and verify

Download the **LTS** (long term support) build from the official Node.js site. LTS gets security fixes for years; the "Current" line moves faster and is for trying new features. On a team, pin the version with a `.nvmrc` file and a `volta` or `nvm` setup so everyone runs the same runtime.

Confirm the install:

```bash
node -v
npm -v
```

Then try the REPL: run `node` with no arguments and you get an interactive prompt where every line is evaluated immediately. Press `Ctrl+C` twice or type `.exit` to leave. It is the fastest way to test a one-liner.

```bash
node -e "console.log(process.versions.v8)"
```

Run a file with `node app.js`. That is the entire command surface you need for now.

## 4. Core system modules

Node ships with a large standard library. You never install these, and they are always in sync with the runtime, which is why importing them by name is safe.

| Module | Purpose | Typical use |
| :--- | :--- | :--- |
| `node:fs/promises` | File system | Read, write, rename and delete files. |
| `node:path` | Path utilities | Join and resolve paths across Windows, macOS and Linux. |
| `node:http` | HTTP server and client | Raw servers, webhooks, proxies. |
| `node:os` | Operating system info | CPU count, memory, hostname. |
| `node:crypto` | Cryptography | Hashes, random ids, HMAC. |
| `node:url` | URL parsing | Convert file URLs to paths. |
| `node:process` | Current process | Arguments, env vars, exit codes. |

The `node:` prefix marks a built-in module. It is optional, but it removes any ambiguity with a package of the same name on npm.

### Reading and writing files

Always prefer the promises API. It keeps your code in the same `async`/`await` style as the rest of the application and gives you real stack traces in `try/catch`.

```javascript
import { readFile, writeFile } from "node:fs/promises";

const settings = JSON.parse(await readFile("settings.json", "utf-8"));

settings.theme = "dark";
await writeFile("settings.json", JSON.stringify(settings, null, 2), "utf-8");

console.log("Saved:", settings);
```

Two details matter. `"utf-8"` tells Node to decode bytes into a string; without it you get a `Buffer`. And `JSON.stringify(value, null, 2)` pretty-prints with two spaces, which makes the file reviewable in a diff.

### Paths, not string concatenation

`"data/" + name` breaks on Windows and breaks again when the path is wrong. `path` knows the rules.

```javascript
import path from "node:path";

path.join("data", "users", "1.json");   // data/users/1.json (platform separators)
path.resolve("tasks.json");             // absolute path from the current directory
path.basename("/data/users/1.json");    // 1.json
path.extname("/data/users/1.json");     // .json
```

`join` builds a path. `resolve` builds an **absolute** path by walking from the current working directory unless you give it an absolute segment. That difference is the source of many "works on my machine" bugs.

### A minimal native HTTP server

```javascript
import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

Run it and open the URL, or use `curl http://localhost:3000/health`. This is the entire foundation that Express wraps. Notice how much of it is manual: routing, status codes, headers, body parsing and error handling are all yours to write. Hold that thought for the next article.

### `__dirname` does not exist in ES Modules

Two lines in a CommonJS file that you cannot copy into an ES module:

```javascript
// CommonJS only
console.log(__dirname, __filename);
```

In ES Modules, use `import.meta`:

```javascript
import path from "node:path";
import { fileURLToPath } from "node:url";

// Node 20.11 and newer
console.log(import.meta.dirname);

// Works on older versions
const here = path.dirname(fileURLToPath(import.meta.url));
```

This matters the moment your script is launched from somewhere other than its own folder.

## 5. Dependency management with npm

**npm (Node Package Manager)** ships with Node.js and connects to the largest registry of open-source JavaScript packages in the world. It does three jobs: installs packages, records them in `package.json`, and runs scripts.

### Initialize a project

```bash
mkdir node-demo
cd node-demo
npm init -y
```

`npm init -y` writes a `package.json` with defaults. Run `npm init` without the flag if you want the interactive questionnaire.

A realistic `package.json` looks like this:

```json
{
  "name": "node-cli-demo",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.0"
  }
}
```

### `dependencies` vs `devDependencies`

- **dependencies** (`npm install express`) are required for the app to run in production: web frameworks, database drivers, validation libraries.
- **devDependencies** (`npm install -D nodemon`) are tooling used only while developing: auto-restart servers, linters, test runners and bundlers.

The split matters when you deploy. Production installs run with `npm install --omit=dev`, which skips dev tooling and keeps the container small. It also matters for security: a smaller dependency tree is a smaller attack surface.

### Version ranges and the lockfile

npm records a **range**, not an exact version. The caret and tilde mean different things:

```text
^1.4.2   allows 1.x.x, but not 2.0.0
~1.4.2   allows 1.4.x, but not 1.5.0
1.4.2    exactly 1.4.2
```

Semantic versioning reads `major.minor.patch`. A major bump may break your code, which is why `^` stops there. One trap: for `0.x` versions, `^0.2.3` only allows `0.2.x`, because every `0.x` minor release is treated as potentially breaking.

The exact versions actually installed live in `package-lock.json`. Commit that file. It is what makes a build reproducible, and `npm ci` uses it to install exactly what CI and your teammates have.

Also commit a `.gitignore` containing `node_modules/` and your `.env`. Never commit either one.

### Scripts

The `"scripts"` block gives every task a name, so nobody has to remember flags.

```bash
npm start        # special-cased by npm, runs the "start" script
npm run dev      # anything else needs "run"
npm run build
```

`node --watch index.js` restarts the process when a file changes, which removes the need for nodemon in most modern projects. Either way, `dev` is for your machine and `start` is what a server runs.

### `npx` runs a tool without installing it globally

```bash
npx serve public
npx eslint .
```

`npx` downloads the package into a temporary cache, runs it, and leaves your global environment clean. Global installs (`npm install -g`) should be rare: they are invisible in `package.json`, so the next person cannot reproduce your setup.

## 6. CommonJS vs ES Modules

Node supports two module systems. You will meet both, because most packages published before 2020 are CommonJS.

| Feature | CommonJS | ES Modules |
| :--- | :--- | :--- |
| Import | `require("./file")` | `import x from "./file.js"` |
| Export | `module.exports = x` | `export default x` / `export const x` |
| Enable | default | `"type": "module"` in `package.json` |
| Top-level await | Not allowed | Allowed |
| Directory path | `__dirname` | `import.meta.dirname` |
| Relative extension | Optional | Required (`./utils.js`) |
| Loaded | Synchronously | Asynchronously, hoisted |

To use ES Modules everywhere, add one line to `package.json`:

```json
{
  "type": "module"
}
```

After that, every `.js` file in the project is an ES module. Old code that calls `require` will fail with `require is not defined in ES module scope`, which is a clear enough signal to convert it.

```javascript
// Legacy CommonJS
const fs = require("fs");
module.exports = myFunction;

// Modern ES Modules
import fs from "node:fs/promises";
export default myFunction;
```

Three details that trip people up:

- **File extensions are mandatory** in relative imports: `import { sum } from "./math.js"`, not `"./math"`.
- **Top-level `await` works** in ES Modules, which is why the CLI below can call `await addTask(...)` at the end of the file without wrapping it in a function.
- **Importing JSON** needs an assertion: `import data from "./data.json" with { type: "json" }`. Reading the file with `fs` is often simpler.

You can also mix per file: `.mjs` is always an ES module and `.cjs` is always CommonJS, regardless of the `type` field. That is the escape hatch when one legacy dependency refuses to cooperate.

## Hands-on: build a Node.js JSON CLI tool

You will build `tasks`, a command-line task logger that reads, parses, updates and writes structured JSON to a local file using only the standard library.

### Step 1: project setup

```bash
mkdir node-task-cli
cd node-task-cli
npm init -y
```

Open `package.json` and add `"type": "module"` under `"version"`. Nothing else is required: no dependencies, no build step.

### Step 2: write the CLI script

Create `cli.js`:

```javascript
import fs from "node:fs/promises";
import path from "node:path";

// Resolve an OS-safe absolute path to tasks.json in the current directory
const DATA_FILE = path.resolve("tasks.json");

// 1. Read and parse existing tasks, or return an empty array if the file is missing
const loadTasks = async () => {
  try {
    const rawData = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(rawData);
  } catch (error) {
    if (error.code === "ENOENT") return []; // File has not been created yet
    throw error;
  }
};

// 2. Write updated tasks back to disk with readable formatting
const saveTasks = async (tasks) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2), "utf-8");
};

// 3. Add a new task from the command-line arguments
const addTask = async (title) => {
  const tasks = await loadTasks();
  const newTask = {
    id: Date.now(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const updatedTasks = [...tasks, newTask];
  await saveTasks(updatedTasks);
  console.log(`Added task: "${title}"`);
};

// 4. List every saved task
const listTasks = async () => {
  const tasks = await loadTasks();

  if (tasks.length === 0) {
    console.log("No tasks found.");
    return;
  }

  console.log("\nYour Tasks:");
  tasks.forEach((task, index) => {
    const status = task.completed ? "[x]" : "[ ]";
    console.log(`${index + 1}. ${status} ${task.title}`);
  });
};

// Parse the command and argument from process.argv
const [, , command, ...args] = process.argv;

if (command === "add" && args.length > 0) {
  await addTask(args.join(" "));
} else if (command === "list") {
  await listTasks();
} else {
  console.log('Usage:\n  node cli.js add "Your task here"\n  node cli.js list');
}
```

### Step 3: test it in the terminal

```bash
node cli.js add "Master Node.js fs/promises"
node cli.js add "Configure ES Modules"
node cli.js list
```

Expected output:

```text
Added task: "Master Node.js fs/promises"
Added task: "Configure ES Modules"

Your Tasks:
1. [ ] Master Node.js fs/promises
2. [ ] Configure ES Modules
```

Now open `tasks.json`. You should see a real file on disk:

```json
[
  {
    "id": 1764672000000,
    "title": "Master Node.js fs/promises",
    "completed": false,
    "createdAt": "2026-12-02T09:20:00.000Z"
  }
]
```

That is the whole point of the exercise: the same JavaScript you wrote in the browser is now reading and writing the operating system's file system.

## How the CLI works

- `process.argv` is an array of strings: the Node binary, the script path, then your arguments. Destructuring `[, , command, ...args]` discards the first two and collects the rest.
- `args.join(" ")` rebuilds a quoted multi-word title, because the shell splits arguments on spaces.
- `loadTasks` awaits `readFile`. If the file does not exist, the rejection carries `error.code === "ENOENT"`, so the function returns an empty array instead of crashing. Any other error, such as a permissions problem, is rethrown.
- `saveTasks` uses `JSON.stringify(tasks, null, 2)` so the file stays readable and diff-friendly.
- `[...tasks, newTask]` creates a new array instead of mutating the old one, matching the immutable style from the last article.
- Top-level `await` works because `"type": "module"` makes `cli.js` an ES module.

## Extend the CLI

Add a `complete` command. Notice that it validates input and sets a non-zero exit code on failure, which is what makes a CLI scriptable.

```javascript
const completeTask = async (index) => {
  const tasks = await loadTasks();
  const target = tasks[Number(index) - 1];

  if (!target) {
    console.error(`No task at position ${index}`);
    process.exitCode = 1;
    return;
  }

  const updated = tasks.map((task, i) =>
    i === Number(index) - 1 ? { ...task, completed: true } : task
  );

  await saveTasks(updated);
  console.log(`Completed: "${target.title}"`);
};
```

Wire it into the command block:

```javascript
} else if (command === "complete" && args[0]) {
  await completeTask(args[0]);
}
```

Other worthwhile upgrades:

1. Replace `Date.now()` with `crypto.randomUUID()` so ids stay unique when two tasks are added in the same millisecond.
2. Support `remove <index>` using `filter`.
3. Accept a `--data` flag so the tool can point at a different file.
4. Store the file next to the script with `path.join(import.meta.dirname, "tasks.json")` instead of relying on the current directory.

## Common beginner mistakes

| Mistake | Why it hurts | Fix |
| :--- | :--- | :--- |
| Running `npm install` in the wrong folder | Creates a stray `package.json` and `node_modules`. | Check `pwd` and the folder contents first. |
| Committing `node_modules` | Thousands of files, platform-specific binaries. | Add it to `.gitignore`. |
| Forgetting `"type": "module"` | `import` throws a syntax error. | Add it, or rename the file to `.mjs`. |
| Omitting the extension in a relative import | `ERR_MODULE_NOT_FOUND` in ES Modules. | Write `./utils.js`. |
| Using `readFileSync` in a request handler | Every request waits behind the disk. | Use `fs/promises` and `await`. |
| Ignoring `error.code` | A missing file looks like a crash. | Check `ENOENT` explicitly. |
| Editing `package-lock.json` by hand | Installs drift from what was tested. | Regenerate it with `npm install`. |
| Installing everything as a dependency | Larger production image, slower deploys. | Use `-D` for tooling. |
| Trusting `path.resolve` for script-relative paths | It follows the current directory, not the file. | Use `import.meta.dirname`. |

## Debug a Node.js script

- **Read the error code.** `ENOENT` means no such file, `EACCES` means permissions, `ERR_MODULE_NOT_FOUND` means a bad import path. The code is usually more useful than the message.
- **Use `node --watch`.** It restarts on change and prints the previous crash, so you do not have to remember to rerun the command.
- **Inspect with DevTools.** Run `node --inspect-brk cli.js`, open `chrome://inspect` in Chrome and step through the code with real breakpoints.
- **Log the shape, not the story.** `console.log({ tasks, file: DATA_FILE })` answers three questions at once and keeps the label attached.
- **Set an exit code.** `process.exitCode = 1` lets CI and shell scripts detect failure without killing the process mid-write.
- **Check the working directory.** `process.cwd()` is the folder you ran the command from, which is not always the folder the script lives in.

## Quick checklist

- Node.js and npm versions confirmed with `node -v` and `npm -v`.
- `package.json` exists, with `name`, `version` and a `"scripts"` block.
- `"type": "module"` set if the project uses `import`.
- Runtime packages in `dependencies`, tooling in `devDependencies`.
- `package-lock.json` committed, `node_modules/` ignored.
- Relative imports include the file extension.
- Every `await` that can fail sits in `try/catch`.
- File paths built with `path`, not string concatenation.
- Async file access uses `fs/promises`, never `readFileSync` in a handler.
- A missing file returns a sane default instead of a stack trace.
- The CLI prints usage text when arguments are wrong.
- Failures set `process.exitCode`.

## Conclusion and next steps

You now know what Node.js is made of, how the event loop keeps one thread busy serving many connections, which core modules replace browser APIs, and how npm records a project so anyone can rebuild it. The CLI you wrote touches the file system, parses arguments and persists JSON, which is the same shape as a backend service with an HTTP layer on top.

Your action items:

1. Rebuild the task CLI from memory, without copying the code.
2. Add `complete` and `remove` commands with input validation.
3. Switch the data file to `path.join(import.meta.dirname, "tasks.json")` and run the tool from a different folder to prove it works.
4. Add a `dev` script using `node --watch`.
5. Break your own code on purpose: point it at a read-only file, then at invalid JSON, and handle both errors cleanly.

**Writing native HTTP servers in core Node requires a lot of boilerplate.** Next, we introduce **Express.js** to streamline server development and build clean REST APIs, so routing, middleware and JSON parsing stop being your problem.
