const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Andrade1982.',
    database: 'ginasio'
});

db.connect((err) => {
    if (err) {
        console.error('Erro a ligar à base de dados:', err);
        return;
    }
    console.log('Ligado à base de dados MySQL.');
});

module.exports = db;
