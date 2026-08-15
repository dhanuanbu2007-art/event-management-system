const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const session = require("express-session");

const app = express();
const PORT = 3000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Database
const db = new sqlite3.Database("./collegeevent.db");

// Middleware
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: "collegeevent",
    resave: false,
    saveUninitialized: true
}));

// Open Admin Login Page
app.get("/adminlogin", (req, res) => {
    res.sendFile(path.join(__dirname, "admin", "adminlogin.html"));
});

// Check Admin Login
app.post("/adminLogin", (req, res) => {

    const { username, password } = req.body;

    db.get(
        "SELECT * FROM admin WHERE username=? AND password=?",
        [username, password],
        (err, row) => {

            if (err) {
                return res.send("Database Error");
            }

            if (row) {
                req.session.admin = row.id;
                res.sendFile(path.join(__dirname, "admin","dashboard.html"));
            } else {
                res.send("Invalid Username or Password");
            }

        }
    );
});
app.post("/addEvent", (req, res) => {

    const {
        event_name,
        department,
        date,
        time,
        venue,
        fee,
        prize,
        description
    } = req.body;

    db.run(
        `INSERT INTO events
        (event_name, department, date, time, venue, fee, prize, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [event_name, department, date, time, venue, fee, prize, description],
        function(err) {

            if (err) {
                console.log(err);
                return res.send("Error adding event.");
            }

            res.send("Event added successfully!");
        }
    );
});
app.get("/events", (req, res) => {

    db.all("SELECT * FROM events", [], (err, rows) => {

        if (err) {
            return res.send("Database Error");
        }

        res.render("events", {
            events: rows
        });

    });

});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});