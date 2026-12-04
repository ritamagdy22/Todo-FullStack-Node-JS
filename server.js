// ---------- 1. TOOLS ----------
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();   // create the server FIRST
app.use(cors());         // then use cors
app.use(express.json());    // create the server


// ---------- 2. DATABASE CONNECTION ----------
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "NewPass123!", // the password you use in Workbench
  database: "todo",                // the database name from your screenshot
});

// ---------- 3. HELPER ----------
async function run(sql, values) {
    // calling table name and it's column 
  const [rows] = await db.query(sql, values); // send sql query and it' values
  return rows;                                // return these values
}

// ---------- 4. CRUD ----------

// CREATE: add a todo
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
// READ ALL: get every todo
app.get("/todos", async (req, res) => {
  try {
    const todos = await run("SELECT * FROM todos");
    res.json(todos);
  } catch (err) {
    console.log(err);                       // shows in your terminal
    res.status(500).json({ error: err.message });
  }
});

// READ ONE: get one todo by id  example http://localhost:5000/todos/1
app.get("/todos/:id", async (req, res) => {
  const id = req.params.id;                                      // 1. id from the address
  const todos = await run("SELECT * FROM todos WHERE id = ?", [id]); // 2. ask MySQL
  res.json(todos[0]);                                            // 3. reply
});

// UPDATE: change a todo
app.put("/todos/:id", async (req, res) => {
  const id = req.params.id;                  // 1. get data
  const title = req.body.title;
  const description = req.body.description;
  const is_done = req.body.is_done;
  await run(
    "UPDATE todos SET title = ?, description = ?, is_done = ? WHERE id = ?", // 2. ask MySQL
    [title, description, is_done, id]
  );
  res.json({ message: "Updated" });          // 3. reply
});

// DELETE: remove a todo
app.delete("/todos/:id", async (req, res) => {
  const id = req.params.id;                          // 1. get data
  await run("DELETE FROM todos WHERE id = ?", [id]); // 2. ask MySQL
  res.json({ message: "Deleted" });                  // 3. reply
});

// ---------- 5. START THE SERVER ----------
app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});