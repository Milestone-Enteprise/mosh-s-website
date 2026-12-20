import mysql from 'mysql2/promise';

import dotenv from "dotenv"
dotenv.config();

export const database = mysql.createPool({
    host : process.env.TIDB_HOST,
    user : process.env.TIDB_USER,
    password:process.env.TIDB_PASSWORD,
    database:process.env.TIDB_DATABASE,
    port: process.env.TIDB_PORT,
    ssl: {
             minVersion: 'TLSv1.2'
    },
   waitForConnections : true,
   queueLimit: 0,
   connectionLimit: 10,
}
     
)

