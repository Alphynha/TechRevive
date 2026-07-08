const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    const query = 'SELECT * FROM componentes';

    db.all(query, [], (erro, linhas) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({ mensagem: 'Erro ao buscar componentes.'});
        }
        return res.status(200).json(linhas);
    });
});

module.exports = router;