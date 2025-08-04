import mysql from 'mysql2/promise'

const conection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Ma@57889019',
  database: 'Atividade1API'
})

export { conection }