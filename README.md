# ✅ Todo App — Node.js + Express + MySQL + Vanilla JS

> A full-stack **CRUD** project and my personal **reference guide**.
> Every time I start a new backend project, I come back here to remember **what each line does and why it is there**.

---

## 📑 Table of Contents

1. [What this project is](#1--what-this-project-is)
2. [Tech stack & libraries (what each one is for)](#2--tech-stack--libraries)
3. [Project structure & file names](#3--project-structure--file-names)
4. [How to start a NEW Node.js project from zero](#4--how-to-start-a-new-nodejs-project-from-zero)
5. [Database setup (MySQL)](#5--database-setup-mysql)
6. [Backend `server.js` — line by line](#6--backend-serverjs--line-by-line)
7. [CRUD explained (the heart of every backend)](#7--crud-explained)
8. [Frontend `index.html` — line by line](#8--frontend-indexhtml--line-by-line)
9. [How the frontend and backend talk (full request journey)](#9--how-the-frontend-and-backend-talk)
10. [API reference](#10--api-reference)
11. [Test the API without a frontend](#11--test-the-api-without-a-frontend)
12. [Common errors & fixes](#12--common-errors--fixes)
13. [Known issues & improvements](#13--known-issues--improvements)
14. [Reusable template for any new project](#14--reusable-template-for-any-new-project)
15. [Cheat sheet](#15--cheat-sheet)

---

## 1. 🎯 What this project is

A simple **Todo list**:

- The **frontend** (HTML + JavaScript) shows the todos and lets me add, edit and delete them.
- The **backend** (Node.js + Express) is a server that receives requests from the frontend.
- The **database** (MySQL) permanently stores the todos.

```
┌──────────────┐    HTTP + JSON     ┌───────────────┐     SQL      ┌────────────┐
│   Browser    │ ─────────────────► │ Express server│ ───────────► │   MySQL    │
│ (index.html) │ ◄───────────────── │  (server.js)  │ ◄─────────── │  (todo db) │
└──────────────┘                    └───────────────┘              └────────────┘
   port 5500                            port 5001                     port 3306
 (Live Server)
```

**Golden rule:** the browser **never** talks to MySQL directly. It always goes through the server.

---

## 2. 🧰 Tech stack & libraries

| Tool | What it is | Why I use it |
|---|---|---|
| **Node.js** | Lets JavaScript run **outside the browser** (on my computer/server) | So I can write the backend in JavaScript |
| **npm** | Node Package Manager — installs libraries | `npm install express` downloads Express |
| **Express** | A framework on top of Node | Makes routes (`/todos`) and handling requests very short and easy |
| **mysql2** | Library that connects Node to MySQL | Sends SQL queries; the `/promise` version lets me use `async/await` |
| **cors** | Middleware that adds CORS headers | Lets the frontend (port 5500) call the backend (port 5001). Without it the browser **blocks** the request |
| **MySQL** | Relational database | Stores the data in tables |
| **MySQL Workbench** | Visual tool for MySQL | Create databases/tables and test queries |
| **Live Server (VS Code)** | Serves the HTML file on port 5500 | Opens the frontend with auto-reload |
| **Thunder Client / Postman** | API testing tools | Test the backend without a frontend |
| **nodemon** *(optional)* | Restarts the server on every save | No need to stop/start manually |

### What is a *server*?
A program that **waits** for requests and **replies** to them. Mine waits on port `5001`. When the frontend asks `GET /todos`, it replies with a list of todos.

### What is *middleware*?
A function that runs **between** the request arriving and my route handling it. Examples:
- `cors()` → adds permission headers
- `express.json()` → reads the JSON body and puts it in `req.body`

---

## 3. 📁 Project structure & file names

```
todo-app/
├── backend/
│   ├── server.js          ← the Express server (all routes live here)
│   ├── package.json       ← project info + list of installed libraries
│   ├── package-lock.json  ← exact versions (auto-generated, commit it)
│   ├── node_modules/      ← downloaded libraries (NEVER commit this)
│   ├── .env               ← secrets like DB password (NEVER commit this)
│   └── .gitignore         ← tells Git what to ignore
├── frontend/
│   ├── index.html         ← the page + JavaScript
│   └── style.css          ← styling
├── database/
│   └── schema.sql         ← SQL to create the database and table
└── README.md              ← this file
```

### File name meanings
| File | Meaning |
|---|---|
| `server.js` | Entry point. The file I run with `node server.js` |
| `package.json` | The "ID card" of the project: name, scripts, dependencies |
| `node_modules/` | Folder where npm puts the libraries (can be huge → ignored by Git) |
| `.env` | Secret settings (passwords, ports) |
| `.gitignore` | List of files Git must not upload |
| `index.html` | By convention, the main page of a website |

**`.gitignore` content:**
```
node_modules/
.env
```

---

## 4. 🚀 How to start a NEW Node.js project from zero

```bash
# 1. Create the folder and go inside
mkdir my-new-project
cd my-new-project

# 2. Create package.json (-y = answer "yes" to all questions)
npm init -y

# 3. Install the libraries I need
npm install express mysql2 cors dotenv

# 4. Install nodemon as a DEV dependency (only for development)
npm install --save-dev nodemon

# 5. Create the main file
#    (Windows PowerShell:  New-Item server.js)
touch server.js

# 6. Create .gitignore
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore

# 7. Run the server
node server.js
# or with auto-restart:
npx nodemon server.js
```

### Add scripts to `package.json`
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```
Now I can run `npm start` or `npm run dev`.

### Install a project that I downloaded from GitHub
```bash
git clone <repo-url>
cd <project>
npm install        # reads package.json and downloads node_modules
```

---

## 5. 🗄️ Database setup (MySQL)

Run this in **MySQL Workbench** (also save it as `database/schema.sql`):

```sql
CREATE DATABASE IF NOT EXISTS todo;
USE todo;

CREATE TABLE IF NOT EXISTS todos (
  id          INT AUTO_INCREMENT PRIMARY KEY,   -- unique number, MySQL fills it automatically
  title       VARCHAR(255) NOT NULL,            -- short text, required
  description TEXT,                             -- long text, optional
  is_done     TINYINT(1) DEFAULT 0,             -- 0 = not done, 1 = done (MySQL has no real boolean)
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- time added, filled automatically
);
```

> ⚠️ The table name in the code (`todos`) must match the table name in MySQL **exactly**.
> The column names must match too (`title`, `description`, `is_done`, `created_at`).

---

## 6. 🖥️ Backend `server.js` — line by line

### Section 1 — Tools (imports)

```javascript
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
```
| Line | Explanation |
|---|---|
| `require("express")` | Loads the Express library I installed with npm |
| `require("mysql2/promise")` | Loads mysql2 **promise version** → allows `await` instead of callbacks |
| `require("cors")` | Loads the CORS middleware |
| `const` | A variable that cannot be re-assigned |

```javascript
const app = express();
app.use(cors());
app.use(express.json());
```
| Line | Explanation |
|---|---|
| `express()` | Creates my server application. **Must be created FIRST**, because I use `app` after |
| `app.use(cors())` | Every request passes through CORS → the browser allows the frontend to call me |
| `app.use(express.json())` | Reads JSON sent by the frontend and puts it in `req.body`. **Without it `req.body` is `undefined`** |

> 🧠 **Order matters:** middleware must be registered **before** the routes that need it.

---

### Section 2 — Database connection

```javascript
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "YOUR_PASSWORD",
  database: "todo",
});
```
| Option | Meaning |
|---|---|
| `createPool` | Creates a **pool** = a group of ready connections that are reused. Faster than opening a new connection per request |
| `host` | Where MySQL lives. `localhost` = my own computer |
| `user` | MySQL username (`root` is the default admin) |
| `password` | The same password I use in Workbench |
| `database` | The schema/database to use |

> 🔐 **Never push the real password to GitHub.** Use `.env` (see [Improvements](#13--known-issues--improvements)).

---

### Section 3 — Helper function

```javascript
async function run(sql, values) {
  const [rows] = await db.query(sql, values);
  return rows;
}
```
| Part | Explanation |
|---|---|
| `async function` | A function that can use `await` inside |
| `sql` | The SQL text, e.g. `"SELECT * FROM todos"` |
| `values` | The values replacing the `?` marks |
| `await db.query(...)` | Sends the query to MySQL and **waits** for the answer |
| `const [rows] = ...` | `query` returns `[rows, fields]`. Array destructuring takes only the first item |
| `return rows` | Gives the result back to whoever called `run()` |

**Why a helper?** So I write `await run(sql, values)` instead of repeating `db.query` + destructuring everywhere (DRY: Don't Repeat Yourself).

**Why the `?` marks?** They are **placeholders**. MySQL treats the values as *data only*, never as SQL code → this **prevents SQL Injection**.

```javascript
// ✅ SAFE
run("SELECT * FROM todos WHERE id = ?", [id]);

// ❌ DANGEROUS — never do this
run("SELECT * FROM todos WHERE id = " + id);
```

---

### Section 4 — CRUD routes

A route has this shape:

```javascript
app.METHOD("/path", async (req, res) => { ... });
```
- `req` (request) = what the client sent me
- `res` (response) = what I send back

| Where the data comes from | Code | Example |
|---|---|---|
| URL parameter | `req.params.id` | `/todos/5` → `"5"` |
| JSON body | `req.body.title` | `{ "title": "Study" }` |
| Query string | `req.query.page` | `/todos?page=2` |

#### ➕ CREATE
```javascript
app.post("/todos", async (req, res) => {
  try {
    const { title, description } = req.body;
    const info = await run(
      "INSERT INTO todos (title, description) VALUES (?, ?)",
      [title, description]
    );
    res.json({ id: info.insertId, title, description });
  } catch (err) {
    console.log("POST ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});
```
| Line | Explanation |
|---|---|
| `app.post` | Handles **POST** requests = "create something new" |
| `try { ... } catch` | If anything fails, the server doesn't crash; I send an error instead |
| `const { title, description } = req.body` | Destructuring: takes `title` and `description` out of the JSON body |
| `INSERT INTO todos (...) VALUES (?, ?)` | SQL to add a row. Each `?` is replaced by the matching item in the array |
| `info.insertId` | MySQL tells me the new row's auto-generated `id` |
| `res.json({...})` | Sends a JSON reply (status 200 by default) |
| `res.status(500)` | Sets HTTP status 500 = "server error" |

#### 📖 READ ALL
```javascript
app.get("/todos", async (req, res) => {
  try {
    const todos = await run("SELECT * FROM todos");
    res.json(todos);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});
```
- `GET` = "give me data"
- `SELECT * FROM todos` = all columns, all rows
- Returns an **array** of objects: `[{ id: 1, title: "..." }, ...]`

#### 📖 READ ONE
```javascript
app.get("/todos/:id", async (req, res) => {
  const id = req.params.id;
  const todos = await run("SELECT * FROM todos WHERE id = ?", [id]);
  res.json(todos[0]);
});
```
- `:id` is a **dynamic part** of the URL. `/todos/7` → `req.params.id === "7"`
- `SELECT` always returns an **array**, so `todos[0]` takes the single item

#### ✏️ UPDATE
```javascript
app.put("/todos/:id", async (req, res) => {
  const id = req.params.id;
  const title = req.body.title;
  const description = req.body.description;
  const is_done = req.body.is_done;
  await run(
    "UPDATE todos SET title = ?, description = ?, is_done = ? WHERE id = ?",
    [title, description, is_done, id]
  );
  res.json({ message: "Updated" });
});
```
- `PUT` = "replace/update this item"
- ⚠️ **Always** keep `WHERE id = ?`. Without it, **every row** gets updated!
- The order of the values array must match the order of the `?` marks

#### 🗑️ DELETE
```javascript
app.delete("/todos/:id", async (req, res) => {
  const id = req.params.id;
  await run("DELETE FROM todos WHERE id = ?", [id]);
  res.json({ message: "Deleted" });
});
```
- ⚠️ **Always** keep `WHERE id = ?`. Without it, the whole table is emptied!

---

### Section 5 — Start the server

```javascript
app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});
```
- `listen(5001, ...)` = start waiting for requests on port **5001**
- The function inside runs once, when the server is ready
- If the port is busy → change the number (that's why 5001 instead of 5000)

---

## 7. 🔁 CRUD explained

**CRUD** = the 4 basic things any app does with data.

| Letter | Action | HTTP method | SQL command | My route | Success meaning |
|---|---|---|---|---|---|
| **C** | Create | `POST` | `INSERT` | `POST /todos` | Add a new todo |
| **R** | Read | `GET` | `SELECT` | `GET /todos`, `GET /todos/:id` | Get todos |
| **U** | Update | `PUT` / `PATCH` | `UPDATE` | `PUT /todos/:id` | Change a todo |
| **D** | Delete | `DELETE` | `DELETE` | `DELETE /todos/:id` | Remove a todo |

### 🧠 The 3-step pattern in EVERY route
```
1. GET the data       (from req.params / req.body)
2. ASK MySQL          (await run(sql, values))
3. REPLY              (res.json(...))
```

### Common HTTP status codes
| Code | Meaning |
|---|---|
| `200` | OK |
| `201` | Created |
| `400` | Bad request (client sent wrong data) |
| `404` | Not found |
| `500` | Server error |

---

## 8. 🌐 Frontend `index.html` — line by line

### HTML part
```html
<div class="todo-style">
  <input type="text" id="todo-input" class="search" placeholder="Enter todo...">
  <button id="submit-style">submit</button>
  <ul id="todo-list"></ul>
</div>
```
- `id="..."` gives each element a unique name so JavaScript can find it
- `<ul id="todo-list">` is empty at first; JavaScript fills it with `<li>` items

### JavaScript part

#### Grab the elements and set the API address
```javascript
const input  = document.getElementById("todo-input");
const button = document.getElementById("submit-style");
const list   = document.getElementById("todo-list");
const API    = "http://localhost:5001/todos";
```
`document.getElementById` finds an HTML element by its `id`.

#### READ — show all todos
```javascript
async function loadTodos() {
  const response = await fetch(API);          // 1. ask the server (GET by default)
  const todos = await response.json();        // 2. convert the reply to a JS array

  list.innerHTML = "";                        // 3. clear the old list
  for (const todo of todos) {                 // 4. loop on every todo
    list.innerHTML += `
      <li>
        ${todo.title} - ${todo.created_at}
        <button onclick="editTodo(${todo.id})">Edit</button>
        <button onclick="deleteTodo(${todo.id})">Delete</button>
      </li>`;
  }
}
```
| Piece | Explanation |
|---|---|
| `fetch(url)` | Sends an HTTP request. Returns a **Promise** |
| `await` | Wait until the answer arrives |
| `response.json()` | Converts the JSON text into real JavaScript data |
| `` `...${x}...` `` | **Template literal**: `${}` inserts a variable inside text |
| `onclick="editTodo(5)"` | When clicked, calls my function with that todo's `id` |

#### DELETE
```javascript
async function deleteTodo(id) {
  await fetch(API + "/" + id, { method: "DELETE" });
  loadTodos();   // refresh the list
}
```

#### UPDATE
```javascript
async function editTodo(id) {
  const newTitle = prompt("New title:");   // popup asking for text
  if (!newTitle) return;                   // user cancelled → stop

  await fetch(API + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle, description: "", is_done: 0 })
  });
  loadTodos();
}
```
| Piece | Explanation |
|---|---|
| `method: "PUT"` | Tells the server this is an update |
| `headers: { "Content-Type": "application/json" }` | Tells the server "my body is JSON". **Without it `express.json()` ignores the body** |
| `JSON.stringify(obj)` | Converts a JS object into JSON text (fetch can only send text) |

#### CREATE
```javascript
button.addEventListener("click", async () => {
  if (input.value === "") return;   // don't add empty todos

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value, description: "" })
  });

  input.value = "";   // clear the input
  loadTodos();        // refresh the list
});

loadTodos();            // run once when the page opens
```
- `addEventListener("click", fn)` = "when the button is clicked, run `fn`"
- The last line `loadTodos()` shows existing todos as soon as the page loads

---

## 9. 🔄 How the frontend and backend talk

**Example: the user clicks "submit" with the text "Study Node".**

```
1. Browser   →  fetch("http://localhost:5001/todos", { method: "POST", body: '{"title":"Study Node","description":""}' })
2. Express   →  cors() allows it → express.json() puts the body in req.body
3. Route     →  app.post("/todos") runs
4. mysql2    →  INSERT INTO todos (title, description) VALUES ('Study Node', '')
5. MySQL     →  saves the row, returns insertId = 12
6. Express   →  res.json({ id: 12, title: "Study Node", description: "" })
7. Browser   →  calls loadTodos() → GET /todos → list refreshed on screen
```

---

## 10. 📚 API reference

Base URL: `http://localhost:5001`

| Method | Endpoint | Body (JSON) | Response |
|---|---|---|---|
| `GET` | `/todos` | — | `[ { id, title, description, is_done, created_at }, ... ]` |
| `GET` | `/todos/:id` | — | `{ id, title, ... }` |
| `POST` | `/todos` | `{ "title": "...", "description": "..." }` | `{ id, title, description }` |
| `PUT` | `/todos/:id` | `{ "title": "...", "description": "...", "is_done": 0 }` | `{ "message": "Updated" }` |
| `DELETE` | `/todos/:id` | — | `{ "message": "Deleted" }` |

---

## 11. 🧪 Test the API without a frontend

**Browser:** open `http://localhost:5001/todos` (only works for GET).

**Thunder Client / Postman:** choose the method, enter the URL, and for POST/PUT set Body → JSON.

**curl:**
```bash
# Create
curl -X POST http://localhost:5001/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"CRUD practice"}'

# Read all
curl http://localhost:5001/todos

# Read one
curl http://localhost:5001/todos/1

# Update
curl -X PUT http://localhost:5001/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express (done)","description":"","is_done":1}'

# Delete
curl -X DELETE http://localhost:5001/todos/1
```

---

## 12. 🛠️ Common errors & fixes

| Error | Cause | Fix |
|---|---|---|
| `Cannot find module 'express'` | Library not installed | `npm install express` |
| `EADDRINUSE: address already in use :::5001` | Port is taken | Change the port or close the other process |
| `ER_ACCESS_DENIED_ERROR` | Wrong MySQL user/password | Check `user` and `password` in the pool |
| `ER_BAD_DB_ERROR: Unknown database` | Database name is wrong / not created | Run `schema.sql`; check `database:` |
| `ER_NO_SUCH_TABLE: Table 'todo.todos' doesn't exist` | Table name mismatch | Make sure the table is named exactly `todos` |
| `Unknown column 'x' in 'field list'` | Column name mismatch | Compare the code with the table columns |
| `ECONNREFUSED 127.0.0.1:3306` | MySQL server isn't running | Start MySQL service |
| `ER_NOT_SUPPORTED_AUTH_MODE` | MySQL 8 auth plugin | `ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'pass';` |
| Browser: `blocked by CORS policy` | `cors()` missing or placed after routes | `app.use(cors())` near the top |
| `req.body` is `undefined` | `express.json()` missing or no `Content-Type` header | Add `app.use(express.json())` + the header on the frontend |
| `Cannot GET /something` | Route doesn't exist / wrong URL | Check the path and method |
| `Failed to fetch` in the browser | Server not running or wrong port | Start the server; check `API` in the frontend |
| Changes don't show | Server wasn't restarted | Restart, or use `nodemon` |

---

## 13. 🔧 Known issues & improvements

### ❗ 1. Don't hard-code the password → use `.env`
```bash
npm install dotenv
```
`.env`
```
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=todo
```
`server.js` (first line)
```javascript
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.listen(process.env.PORT || 5001, () => { ... });
```
And create a `.env.example` (same keys, fake values) to upload to GitHub.

### ❗ 2. Editing resets `is_done` to `0`
In `editTodo` the frontend always sends `is_done: 0`, so editing a finished todo marks it as not done. Fix: send the real current value, or use `PATCH` and update only the changed fields.

### ❗ 3. `innerHTML` with user text (XSS risk)
If someone types `<script>...</script>` as a title, it will be inserted into the page as HTML. Safer approach:
```javascript
const li = document.createElement("li");
li.textContent = `${todo.title} - ${todo.created_at}`;
```

### ❗ 4. Add validation
```javascript
if (!title || title.trim() === "") {
  return res.status(400).json({ error: "Title is required" });
}
```

### ❗ 5. Add `try/catch` + 404 to every route
Only POST and READ-ALL have `try/catch`. If MySQL fails inside the others, the request can hang. Also return 404 when nothing is found:
```javascript
if (todos.length === 0) return res.status(404).json({ error: "Todo not found" });
```

### ❗ 6. Format the date
`created_at` arrives as an ISO string (`2026-12-05T10:30:00.000Z`). Make it friendly:
```javascript
new Date(todo.created_at).toLocaleString();
```

### 💡 More ideas
- A checkbox to toggle `is_done`
- Split the server into `routes/`, `controllers/`, `config/db.js` (MVC structure)
- Add user authentication (JWT)
- Deploy: Render / Railway (backend) + Netlify / Vercel (frontend)

---

## 14. 🧱 Reusable template for any new project

Copy-paste starter for a new resource (replace `todos` with `products`, `students`, ...):

```javascript
require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function run(sql, values) {
  const [rows] = await db.query(sql, values);
  return rows;
}

// CREATE
app.post("/items", async (req, res) => {
  try {
    const { name } = req.body;
    const info = await run("INSERT INTO items (name) VALUES (?)", [name]);
    res.status(201).json({ id: info.insertId, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
app.get("/items", async (req, res) => {
  try {
    res.json(await run("SELECT * FROM items"));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
app.get("/items/:id", async (req, res) => {
  try {
    const rows = await run("SELECT * FROM items WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/items/:id", async (req, res) => {
  try {
    const { name } = req.body;
    await run("UPDATE items SET name = ? WHERE id = ?", [name, req.params.id]);
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete("/items/:id", async (req, res) => {
  try {
    await run("DELETE FROM items WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
```

### ✅ New project checklist
- [ ] `npm init -y`
- [ ] `npm install express mysql2 cors dotenv` + `npm install -D nodemon`
- [ ] Create database + table in Workbench
- [ ] Create `.env` and `.gitignore` (`node_modules/`, `.env`)
- [ ] Write `server.js` (tools → middleware → DB → helper → CRUD → listen)
- [ ] Test every route in Thunder Client
- [ ] Build the frontend (`fetch` + `async/await`)
- [ ] Push to GitHub with a README

---

## 15. 📝 Cheat sheet

### Terminal
```bash
node server.js            # run the server
npx nodemon server.js     # run with auto-restart
npm install <package>     # install a library
npm install               # install everything from package.json
npm uninstall <package>   # remove a library
Ctrl + C                  # stop the server
```

### Git
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

### Order of code in `server.js`
```
1. require() the libraries
2. create app + middleware (cors, express.json)
3. connect to the database
4. helper function
5. routes (CRUD)
6. app.listen()
```

### HTTP method ↔ SQL ↔ meaning
```
POST   → INSERT → Create
GET    → SELECT → Read
PUT    → UPDATE → Update
DELETE → DELETE → Delete
```

### Key words
| Word | Meaning |
|---|---|
| **API** | The set of URLs my server offers to the frontend |
| **Endpoint / Route** | One URL + method, e.g. `GET /todos` |
| **Request (`req`)** | What the client sends |
| **Response (`res`)** | What the server replies |
| **JSON** | Text format for data: `{ "key": "value" }` |
| **Promise / async-await** | A way to wait for slow tasks (database, network) without freezing the app |
| **Pool** | A group of reusable DB connections |
| **Middleware** | A function that runs before the route |
| **CORS** | Browser security rule between different origins (ports/domains) |
| **Placeholder `?`** | Safe slot for values in SQL (prevents SQL injection) |

---

⭐ *Built while learning backend development — Node.js + Express + MySQL.*

<img width="752" height="732" alt="image" src="https://github.com/user-attachments/assets/7b9f1075-7f9f-4aa3-9e88-424b87c9e72b" />

