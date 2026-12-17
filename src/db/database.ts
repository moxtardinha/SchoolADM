import mysql from 'mysql2/promise';

const db = mysql.createPool({
    user: process.env.USERDB || "root",
    password: process.env.PASSDB || "root",
    host: process.env.HOSTDB || "bancomysql",
    port: Number(process.env.PORTDB) || 3306,
    database: process.env.MYSQL_DATABASE || "SistemaEscola",
    allowPublicKeyRetrieval: true
})

export default db;