const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
const { apenasFuncionarios } = require('../middleware/permissoes');

// Adicionar exercício a treino
router.post('/', auth, apenasFuncionarios, (req, res) => {
    const { id_treino, id_exercicio, series, repeticoes } = req.body;

    const sql = "INSERT INTO treino_exercicios (id_treino, id_exercicio, series, repeticoes) VALUES (?, ?, ?, ?)";
    db.query(sql, [id_treino, id_exercicio, series, repeticoes], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.status(201).json({ id: result.insertId, mensagem: 'Exercício adicionado ao treino.' });
    });
});

// Listar exercícios de um treino
router.get('/treino/:id_treino', auth, (req, res) => {
    const { id_treino } = req.params;

    const sql = `
        SELECT te.*, e.nome AS nome_exercicio
        FROM treino_exercicios te
        JOIN exercicios e ON e.id = te.id_exercicio
        WHERE te.id_treino = ?
    `;
    db.query(sql, [id_treino], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

module.exports = router;
