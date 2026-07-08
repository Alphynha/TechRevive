const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    const { busca } = req.query;

    let query = 'SELECT * FROM tutoriais';
    let parametros = [];

    if (busca) {
        query += ' WHERE titulo LIKE ? OR conteudo LIKE ?';
        parametros = [`%${busca}%`, `%${busca}%`];
    }

    db.all(query, [], (erro, linhas) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({ mensagem: 'Erro ao buscar tutoriais.' });
        }
        return res.status(200).json(linhas);
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM tutoriais WHERE id = ?';

    db.get(query, [id], (erro, tutorial) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({ mensagem: 'Erro ao buscar o tutorial.' });
        }

        if (!tutorial) {
            return res.status(404).json({ mensagem: 'Tutorial não encontrado.' });
        }

        return res.status(200).json(tutorial);
    })
})

module.exports = router;