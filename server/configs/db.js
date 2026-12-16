import mysql  from 'mysql2/promise'

const db = mysql.createPool({
  host: process.env.DB_HOST,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  port: process.env.PORT
})


export default db