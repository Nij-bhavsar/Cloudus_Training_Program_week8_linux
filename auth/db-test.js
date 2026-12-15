require('dotenv').config();

const mysql = require('mysql2/promise');

async function connectDatabase() {

    try {

        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: 3306,

            ssl: false,
            allowPublicKeyRetrieval: true
        });

        console.log("MySQL connected successfully!");

        const [rows] = await connection.query(
            "SELECT * FROM students"
        );

        console.log("Student Records:");
        console.log(rows);

        await connection.end();

    } catch (error) {

        console.log("Database connection failed:");
        console.log(error.message);

    }
}

connectDatabase();