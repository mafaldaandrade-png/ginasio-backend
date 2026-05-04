const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
const { apenasFuncionarios, apenasClientes } = require('../middleware/permissoes');

// Criar cliente (público ou rececionista)
router.post('/', (req, res) => {
    const { nome, email, password, telefone } = req.body;

    const sql = "INSERT INTO clientes (nome, email, password, telefone, ativo) VALUES (?, ?, ?, ?, 1)";
    db.query(sql, [nome, email, password, telefone], (err, result) => {
        if (err) {
            console.error("ERRO AO CRIAR CLIENTE:", err);
            return res.status(500).json({ erro: 'Erro no servidor.' });
        }
        res.status(201).json({ id: result.insertId, mensagem: 'Cliente criado com sucesso.' });
    });
});

// Listar todos (apenas funcionários)
router.get('/', auth, apenasFuncionarios, (req, res) => {
    const sql = "SELECT * FROM clientes WHERE ativo = 1";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

// Ver cliente específico (cliente vê o seu, funcionário vê qualquer)
router.get('/:id', auth, (req, res) => {
    const { id } = req.params;

    if (req.user.tipo === 'cliente' && req.user.id != id) {
        return res.status(403).json({ erro: 'Não pode ver outro cliente.' });
    }

    const sql = "SELECT * FROM clientes WHERE id = ? AND ativo = 1";
    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        if (results.length === 0) return res.status(404).json({ erro: 'Cliente não encontrado.' });
        res.json(results[0]);
    });
});

// Atualizar cliente (cliente atualiza o seu, funcionário qualquer)
router.put('/:id', auth, (req, res) => {
    const { id } = req.params;
    const { nome, telefone } = req.body;

    if (req.user.tipo === 'cliente' && req.user.id != id) {
        return res.status(403).json({ erro: 'Não pode alterar outro cliente.' });
    }

    const sql = "UPDATE clientes SET nome = ?, telefone = ? WHERE id = ? AND ativo = 1";
    db.query(sql, [nome, telefone, id], (err) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json({ mensagem: 'Cliente atualizado com sucesso.' });
    });
});

// Apagar cliente (apenas funcionários)
router.delete('/:id', auth, apenasFuncionarios, (req, res) => {
    const { id } = req.params;
    const sql = "UPDATE clientes SET ativo = 0 WHERE id = ?";
    db.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json({ mensagem: 'Cliente desativado com sucesso.' });
    });
});

module.exports = router;
