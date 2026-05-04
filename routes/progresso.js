const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Criar registo de progresso (funcionário ou cliente)
router.post('/', auth, (req, res) => {
    const { id_cliente, peso, gordura, musculo } = req.body;

    const clienteId = req.user.tipo === 'cliente' ? req.user.id : id_cliente;

    const sql = "INSERT INTO progresso (id_cliente, peso, gordura, musculo, data_registo) VALUES (?, ?, ?, ?, NOW())";
    db.query(sql, [clienteId, peso, gordura, musculo], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.status(201).json({ id: result.insertId, mensagem: 'Progresso registado.' });
    });
});

// Listar progresso do cliente
router.get('/meu', auth, (req, res) => {
    if (req.user.tipo !== 'cliente') {
        return res.status(403).json({ erro: 'Apenas clientes.' });
    }

    const sql = "SELECT * FROM progresso WHERE id_cliente = ? ORDER BY data_registo DESC";
    db.query(sql, [req.user.id], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

module.exports = router;
