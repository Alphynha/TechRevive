const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./techrevive.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        email TEXT UNIQUE,
        senha TEXT
        )`
    );
    db.run(`CREATE TABLE IF NOT EXISTS componentes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        descricao TEXT,
        imagem_url TEXT
        )`
    );
    db.run(`CREATE TABLE IF NOT EXISTS tutoriais (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT,
        nivel TEXT,
        tempo TEXT,
        imagem_url TEXT,
        resumo TEXT,
        video_url TEXT,
        descricao TEXT,
        passos TEXT,
        ferramentas TEXT,
        componente_id INTEGER,
        FOREIGN KEY (componente_id) REFERENCES componetes(id)
        )`
    );
    db.run(`CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nomeProduto TEXT,
        descricao TEXT,
        preco REAL,
        usuarioID INTEGER,
        FOREIGN KEY (usuarioID) REFERENCES usuarios(id)
        )`
    );
});

module.exports = db;