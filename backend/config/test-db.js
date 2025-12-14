const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') }); // load from backend root
const mysql = require('mysql2');

// DEBUG: show loaded env variables
console.log('Loaded ENV variables:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '***' : '(empty)');
console.log('DB_NAME:', process.env.DB_NAME);

// Create connection
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Attempt connection
connection.connect(err => {
    if (err) {
        console.error('❌ Connection failed:', err.message);
    } else {
        console.log('✅ Connected to MySQL successfully!');
    }
    connection.end();
});
