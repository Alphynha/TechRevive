const express = require('express');
const router = express.Router();
const db = require('../database');

router.post('/', (req, res) => {
    const { nome, email, dispositivo, descricao } = req.body;

    if (!nome || !email || !descricao) {
        return res.status(400).json({ error: "Nome, e-mail e descrição são obrigatórios." });
    }

    const sql = `INSERT INTO contato (nome, email, dispositivo, descricao) VALUES (?, ?, ?, ?)`;

    db.run(sql, [nome, email, dispositivo || null, descricao], function (err) {
        if (err) {
            return res.status(500).json({ error: "Erro ao enviar solicitação: " + err.message });
        }
        res.status(201).json({ id: this.lastID, mensagem: 'Solicitação enviada com sucesso!' });
    });
});

module.exports = router;
