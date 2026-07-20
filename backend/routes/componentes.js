const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    const query = 'SELECT * FROM componentes';

    db.all(query, [], (erro, linhas) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({ error: 'Erro ao buscar componentes.' });
        }
        return res.status(200).json(linhas);
    });
});

router.post('/', (req, res) => {
    const { nome, descricao, imagem_url } = req.body;

    if (!nome) {
        return res.status(400).json({ error: 'O nome do componente é obrigatório.' });
    }

    const sql = 'INSERT INTO componentes (nome, descricao, imagem_url) VALUES (?, ?, ?)';

    db.run(sql, [nome, descricao, imagem_url], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao cadastrar componente: ' + err.message });
        }
        res.status(201).json({ id: this.lastID, mensagem: 'Componente cadastrado com sucesso!' });
    });
});

router.delete('/:id', (req, res) => {
    db.run('DELETE FROM componentes WHERE id = ?', [req.params.id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao remover componente: ' + err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Componente não encontrado.' });
        }
        res.status(200).json({ mensagem: 'Componente removido com sucesso!' });
    });
});

module.exports = router;