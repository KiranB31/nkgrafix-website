// Load environment variables for local development
// This will process .env file if it exists, otherwise use system env vars
try { require('dotenv').config(); } catch (e) { }

const { Pool } = require('pg');

// Use environment variables for security on Vercel
const isLocal = process.env.POSTGRES_URL && process.env.POSTGRES_URL.includes('localhost');

const pool = new Pool({
    connectionString: process.env.POSTGRES_URL,
    ssl: isLocal ? false : {
        rejectUnauthorized: false
    }
});

// Helper to smooth migration: usage will be changed to db.query
module.exports = {
    getDb: async () => pool
};
