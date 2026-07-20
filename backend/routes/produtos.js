const express = require('express');
const router = express.Router();
const db = require('../database');

function converteTags(produto) {
    if (!produto) return produto;
    let tags = [];
    try {
        const lista = JSON.parse(produto.tags_categoria);
        if (Array.isArray(lista)) tags = lista;
    } catch (e) {
        tags = [];
    }
    return { ...produto, tags_categoria: tags };
}

router.get('/', (req, res) => {
    const sql = `SELECT * FROM produtos`;

    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: "Erro ao buscar produtos: " + err.message });
        }
        res.status(200).json(rows.map(converteTags));
    });
});

router.get('/:id', (req, res) => {
    const sql = `SELECT * FROM produtos WHERE id = ?`;

    db.get(sql, [req.params.id], (err, produto) => {
        if (err) {
            return res.status(500).json({ error: "Erro ao buscar produto: " + err.message });
        }
        if (!produto) {
            return res.status(404).json({ error: "Produto não encontrado." });
        }
        res.status(200).json(converteTags(produto));
    });
});

router.post('/', (req, res) => {
    const { titulo, descricao, preco, imagem_url, tags_categoria, usuario_id } = req.body;

    if (!titulo || !preco || !usuario_id) {
        return res.status(400).json({ error: "Título, preço e ID do usuário são obrigatórios." });
    }

    const tags = JSON.stringify(Array.isArray(tags_categoria) ? tags_categoria : []);
    const sql = `INSERT INTO produtos (titulo, descricao, preco, imagem_url, tags_categoria, usuario_id)
                 VALUES (?, ?, ?, ?, ?, ?)`;

    db.run(sql, [titulo, descricao, preco, imagem_url, tags, usuario_id], function (err) {
        if (err) {
            return res.status(500).json({ error: "Erro ao cadastrar produto: " + err.message });
        }
        res.status(201).json({ id: this.lastID, mensagem: 'Produto cadastrado com sucesso!' });
    });
});

router.delete('/:id', (req, res) => {
    db.run('DELETE FROM produtos WHERE id = ?', [req.params.id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao remover produto: ' + err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Produto não encontrado.' });
        }
        res.status(200).json({ mensagem: 'Produto removido com sucesso!' });
    });
});

module.exports = router;
