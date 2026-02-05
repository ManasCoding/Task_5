import express from "express";
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let users = [];

/* ---------- PAGE ---------- */
app.get("/", (req, res) => {
    res.render("signup");
});

/* ---------- API (CRUD) ---------- */

// CREATE
app.post("/api/users", (req, res) => {
    const user = {
        id: Date.now(),
        username: req.body.username.trim(),
        email: req.body.email.trim()
    };

    users.push(user);
    res.json(user);
});

// READ
app.get("/api/users", (req, res) => {
    res.json(users);
});

// DELETE
app.delete("/api/users/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.json({ message: "User deleted" });
});




app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});