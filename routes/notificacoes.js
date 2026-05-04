const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Criar notificação (funcionário)
router.post('/', auth, (req, res) => {
    const { id_utilizador, tipo, mensagem } = req.body;

    const sql = "INSERT INTO notificacoes (id_utilizador, tipo, mensagem, lida, data_criacao) VALUES (?, ?, ?, 0, NOW())";
    db.query(sql, [id_utilizador, tipo, mensagem], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.status(201).json({ id: result.insertId, mensagem: 'Notificação criada.' });
    });
});

// Listar notificações do utilizador autenticado
router.get('/minhas', auth, (req, res) => {
    const sql = "SELECT * FROM notificacoes WHERE id_utilizador = ? ORDER BY data_criacao DESC";
    db.query(sql, [req.user.id], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

// Marcar como lida
router.put('/:id/lida', auth, (req, res) => {
    const { id } = req.params;

    const sql = "UPDATE notificacoes SET lida = 1 WHERE id = ? AND id_utilizador = ?";
    db.query(sql, [id, req.user.id], (err) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json({ mensagem: 'Notificação marcada como lida.' });
    });
});

module.exports = router;
