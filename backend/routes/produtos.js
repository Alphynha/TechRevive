const express = require('express');
const router = express.Router();
const db = require('../database');

router.post('/', (req, res) => {
    const { nomeProduto, descricao, preco, usuarioId } = req.body;

    if (!nomeProduto || !preco || !usuarioId) {
        return res.status(400).json({ error: "Nome do produto, preço e ID do usuário são obrigatórios." });
    }

    const sql = `INSERT INTO produtos (nomeProduto, descricao, preco, usuarioID) VALUES (?, ?, ?, ?)`;

    db.run(sql, [nomeProduto, descricao, preco, usuarioId], function(err) {
        if (err) {
            return res.status(500).json({ error: "Erro ao cadastrar produto: " + err.message });
        }
        res.status(201).json({
            id: this.lastID,
            mensagem: 'Produto cadastrado com sucesso!',
            produto: nomeProduto,
            descricao,
            preco,
            autorId: usuarioId
        });
    });
});

router.get('/', (req, res) => {
    const sql = `SELECT * FROM produtos`;

    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: "Erro ao buscar produtos: " + err.message });
        }
        res.status(200).json(rows);
    });
});

module.exports = router;