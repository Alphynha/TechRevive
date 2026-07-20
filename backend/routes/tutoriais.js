const express = require('express');
const router = express.Router();
const db = require('../database');

function converteListas(tutorial) {
    if (!tutorial) return tutorial;
    return {
        ...tutorial,
        passos: parseLista(tutorial.passos),
        ferramentas: parseLista(tutorial.ferramentas),
    };
}

function parseLista(texto) {
    if (!texto) return [];
    try {
        const lista = JSON.parse(texto);
        return Array.isArray(lista) ? lista : [];
    } catch (e) {
        return [];
    }
}

router.get('/', (req, res) => {
    const { busca } = req.query;

    let query = 'SELECT * FROM tutoriais';
    let parametros = [];

    if (busca) {
        query += ' WHERE titulo LIKE ? OR descricao LIKE ? OR resumo LIKE ?';
        parametros = [`%${busca}%`, `%${busca}%`, `%${busca}%`];
    }

    db.all(query, parametros, (erro, linhas) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({ error: 'Erro ao buscar tutoriais.' });
        }
        return res.status(200).json(linhas.map(converteListas));
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM tutoriais WHERE id = ?';

    db.get(query, [id], (erro, tutorial) => {
        if (erro) {
            console.error(erro);
            return res.status(500).json({ error: 'Erro ao buscar o tutorial.' });
        }

        if (!tutorial) {
            return res.status(404).json({ error: 'Tutorial não encontrado.' });
        }

        return res.status(200).json(converteListas(tutorial));
    })
})

router.post('/', (req, res) => {
    const { titulo, nivel, tempo, imagem_url, resumo, video_url, descricao, passos, ferramentas, componente_id } = req.body;

    if (!titulo) {
        return res.status(400).json({ error: 'O título do tutorial é obrigatório.' });
    }

    const sql = `INSERT INTO tutoriais
        (titulo, nivel, tempo, imagem_url, resumo, video_url, descricao, passos, ferramentas, componente_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
        titulo, nivel, tempo, imagem_url, resumo, video_url, descricao,
        JSON.stringify(Array.isArray(passos) ? passos : []),
        JSON.stringify(Array.isArray(ferramentas) ? ferramentas : []),
        componente_id || null,
    ];

    db.run(sql, params, function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao cadastrar tutorial: ' + err.message });
        }
        res.status(201).json({ id: this.lastID, mensagem: 'Tutorial cadastrado com sucesso!' });
    });
});

router.delete('/:id', (req, res) => {
    db.run('DELETE FROM tutoriais WHERE id = ?', [req.params.id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao remover tutorial: ' + err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Tutorial não encontrado.' });
        }
        res.status(200).json({ mensagem: 'Tutorial removido com sucesso!' });
    });
});

module.exports = router;
