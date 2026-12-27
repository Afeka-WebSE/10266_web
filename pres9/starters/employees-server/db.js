// employees-server/db.js - ONE connection pool for the whole server
// The settings come from the .env file (see .env), loaded by:
//     node --env-file=.env ...
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME ?? 'web_course',
    connectionLimit: 10,      // up to 10 open connections, reused between requests
    decimalNumbers: true,     // DECIMAL columns (rating) come back as numbers, not strings
});

// Called once when the server starts - fails fast with a clear message
export const testConnection = async () => {
    try {
        await pool.query('SELECT 1');
        console.log(`Connected to MySQL database "${process.env.DB_NAME ?? 'web_course'}"`);
    } catch (err) {
        console.error('Could not connect to MySQL:', err.message);
        console.error('Check that MySQL is running and that the values in .env are correct.');
        process.exit(1);
    }
};
