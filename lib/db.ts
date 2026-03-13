import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Kosongkan jika pakai Laragon default
  database: 'film_api', // Nama database yang kita buat tadi
});

export default pool;