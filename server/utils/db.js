const mysql = require('mysql2');

const pool = mysql.createPool({

    host:'localhost',
    user:'D4_92563_Samruddha',
    password:'manager',
    database:'moviesdb'
});

module.exports = pool;