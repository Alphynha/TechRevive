const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'techrevive.db'));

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
        FOREIGN KEY (componente_id) REFERENCES componentes(id)
        )`
    );
    db.run(`CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT,
        descricao TEXT,
        preco REAL,
        imagem_url TEXT,
        tags_categoria TEXT,
        usuario_id INTEGER,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        )`
    );
    db.run(`CREATE TABLE IF NOT EXISTS contato (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        email TEXT,
        dispositivo TEXT,
        descricao TEXT,
        data TEXT DEFAULT CURRENT_TIMESTAMP
        )`
    );
});

module.exports = db;