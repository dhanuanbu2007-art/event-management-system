const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./collegeevent.db");

db.serialize(() => {

    // Admin Table
    db.run(`
        CREATE TABLE IF NOT EXISTS admin (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT,
            password TEXT
        )
    `);

    // Events Table
    db.run(`
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_name TEXT,
            department TEXT,
            date TEXT,
            time TEXT,
            venue TEXT,
            fee INTEGER,
            prize TEXT,
            description TEXT
        )
    `);

    console.log("Tables created successfully!");

});

db.close();