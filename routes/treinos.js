const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
const { apenasFuncionarios } = require('../middleware/permissoes');

// Criar treino (funcionário)
router.post('/', auth, apenasFuncionarios, (req, res) => {
    const { id_cliente, nome, descricao } = req.body;

    const sql = "INSERT INTO treinos (id_cliente, nome, descricao, ativo) VALUES (?, ?, ?, 1)";
    db.query(sql, [id_cliente, nome, descricao], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.status(201).json({ id: result.insertId, mensagem: 'Treino criado com sucesso.' });
    });
});

// Listar treinos de um cliente (cliente vê os seus, funcionário vê qualquer)
router.get('/cliente/:id_cliente', auth, (req, res) => {
    const { id_cliente } = req.params;

    if (req.user.tipo === 'cliente' && req.user.id != id_cliente) {
        return res.status(403).json({ erro: 'Não pode ver treinos de outro cliente.' });
    }

    const sql = "SELECT * FROM treinos WHERE id_cliente = ? AND ativo = 1";
    db.query(sql, [id_cliente], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

module.exports = router;
