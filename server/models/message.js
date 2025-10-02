const sqlite3 = require('sqlite3').verbose();

let db = new sqlite3.Database('./db/MessageDb.db', (err) => {
    if (err) {
        console.error(err.message); 
    }
    console.log('Connected to the messageDb database.');
});

db.run(`CREATE TABLE IF NOT EXISTS messages(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    message TEXT NOT NULL

)`, (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log("Messages table created");
});


module.exports = db;