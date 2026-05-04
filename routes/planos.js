const express = require('express');
const router = express.Router();
const db = require('../config/db');

// LISTAR PLANOS
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM planos';

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro ao obter planos.' });
        return res.json(results);
    });
});

// CRIAR PLANO
router.post('/', (req, res) => {
    const { nome, descricao, preco, duracao_meses } = req.body;

    if (!nome || !preco || !duracao_meses) {
        return res.status(400).json({ erro: 'Campos obrigatórios em falta.' });
    }

    const sql = `
        INSERT INTO planos (nome, descricao, preco, duracao_meses)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [nome, descricao, preco, duracao_meses], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao criar plano.' });
        return res.json({ mensagem: 'Plano criado com sucesso!', id: result.insertId });
    });
});

// EDITAR PLANO
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { nome, descricao, preco, duracao_meses } = req.body;

    const sql = `
        UPDATE planos
        SET nome=?, descricao=?, preco=?, duracao_meses=?
        WHERE id=?
    `;

    db.query(sql, [nome, descricao, preco, duracao_meses, id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao editar plano.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Plano não encontrado.' });

        return res.json({ mensagem: 'Plano atualizado com sucesso!' });
    });
});

// APAGAR PLANO
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM planos WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao apagar plano.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Plano não encontrado.' });

        return res.json({ mensagem: 'Plano apagado com sucesso!' });
    });
});

module.exports = router;
