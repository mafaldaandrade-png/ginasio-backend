const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Cliente marca treino como concluído
router.post('/', auth, (req, res) => {
    const { id_treino } = req.body;

    if (req.user.tipo !== 'cliente') {
        return res.status(403).json({ erro: 'Apenas clientes podem marcar treino concluído.' });
    }

    const sql = "INSERT INTO treinos_concluidos (id_treino, id_cliente, data_conclusao) VALUES (?, ?, NOW())";
    db.query(sql, [id_treino, req.user.id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.status(201).json({ id: result.insertId, mensagem: 'Treino marcado como concluído.' });
    });
});

// Listar treinos concluídos do cliente
router.get('/meus', auth, (req, res) => {
    if (req.user.tipo !== 'cliente') {
        return res.status(403).json({ erro: 'Apenas clientes.' });
    }

    const sql = `
        SELECT tc.*, t.nome 
        FROM treinos_concluidos tc
        JOIN treinos t ON t.id = tc.id_treino
        WHERE tc.id_cliente = ?
    `;
    db.query(sql, [req.user.id], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

module.exports = router;
