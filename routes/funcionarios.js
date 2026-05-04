const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');
const { apenasFuncionarios } = require('../middleware/permissoes');

// Criar funcionário (apenas funcionários – na prática, admin)
router.post('/', auth, apenasFuncionarios, (req, res) => {
    const { nome, email, password, cargo } = req.body;

    const hash = bcrypt.hashSync(password, 10);
    const sql = "INSERT INTO funcionarios (nome, email, password, cargo, ativo) VALUES (?, ?, ?, ?, 1)";
    db.query(sql, [nome, email, hash, cargo], (err, result) => {
        if (err) {
            console.error("ERRO AO CRIAR FUNCIONÁRIO:", err);
            return res.status(500).json({ erro: 'Erro no servidor.' });
        }
        res.status(201).json({ id: result.insertId, mensagem: 'Funcionário criado com sucesso.' });
    });
});

// Listar funcionários
router.get('/', auth, apenasFuncionarios, (req, res) => {
    const sql = "SELECT id, nome, email, cargo, ativo FROM funcionarios";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

// Atualizar funcionário
router.put('/:id', auth, apenasFuncionarios, (req, res) => {
    const { id } = req.params;
    const { nome, email, cargo, ativo } = req.body;

    const sql = "UPDATE funcionarios SET nome = ?, email = ?, cargo = ?, ativo = ? WHERE id = ?";
    db.query(sql, [nome, email, cargo, ativo, id], (err) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json({ mensagem: 'Funcionário atualizado com sucesso.' });
    });
});

// Apagar (desativar)
router.delete('/:id', auth, apenasFuncionarios, (req, res) => {
    const { id } = req.params;
    const sql = "UPDATE funcionarios SET ativo = 0 WHERE id = ?";
    db.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json({ mensagem: 'Funcionário desativado com sucesso.' });
    });
});

module.exports = router;
