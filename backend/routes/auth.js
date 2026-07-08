const express = require('express');
const router = express.Router();
const db = require('../database');
const bcrypt = require('bcrypt');

router.post('/cadastro', async (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ error: "Todos os campos (nome, email, senha) são obrigatórios." });
    }

    try {
        // 1. Gera o hash da senha (custo 10)
        const senhaHash = await bcrypt.hash(senha, 10);

        // 2. Insere no banco
        const sql = `INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)`;
        db.run(sql, [nome, email, senhaHash], function(err) {
            if (err) {
                return res.status(400).json({ error: "Erro ao cadastrar: " + err.message });
            }
            res.status(201).json({ id: this.lastID, mensagem: "Usuário cadastrado com sucesso!" });
        });
    } catch (error) {
        res.status(500).json({ error: "Erro no servidor." });
    }
});

router.post('/login', (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ mensagem: 'E-mail e senha são obrigatórios.'});
    }
    try {
        db.get('SELECT * FROM usuarios WHERE email = ?', [email], async (erro, usuario) => {
            if (erro) {
                return res.status(500).json({ mensagem: 'Erro interno no banco de dados.' });
            }

            if (!usuario) {
                return res.status(401).json({ mensagem: 'E-mail ou senha inválidos.' });
            }

            const senhaValida = await bcrypt.compare(senha, usuario.senha);

            if (!senhaValida) {
                return res.status(401).json({ mensagem: 'E-mail ou senha inválidos.' });
            }

            return res.status(200).json({
                mensagem: 'Login realizado com sucesso!',
                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email
                }
            });
        });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao processar login.' });
    }
})

module.exports = router;