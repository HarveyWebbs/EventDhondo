// db.js
const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    user: 'sa',                                  // Your hardcoded username
    password: '12345678',       // Your hardcoded password
    server: 'localhost',                         
    database: 'EventDhondo',                     
    options: {
        encrypt: false, 
        trustServerCertificate: true 
    },
    port: 1433
};

// Create a connection pool and export it
const poolPromise = sql.connect(dbConfig)
    .then(pool => {
        if (pool.connected) {
            console.log('✅ Connected to SQL Server Successfully!');
        }
        return pool;
    })
    .catch(err => {
        console.error('❌ Database Connection Failed!', err);
        process.exit(1); // Stop the server if the DB fails to connect
    });

module.exports = { sql, poolPromise };