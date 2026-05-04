const express = require('express');
const router = express.Router();
const db = require('../config/db');

// LISTAR INSCRIÇÕES
router.get('/', (req, res) => {
    const sql = `
        SELECT i.*, c.nome AS nome_cliente, p.nome AS nome_plano
        FROM inscricoes i
                 JOIN clientes c ON i.cliente_id = c.id
                 JOIN planos p ON i.plano_id = p.id
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro ao obter inscrições.' });
        return res.json(results);
    });
});

// CRIAR INSCRIÇÃO
router.post('/', (req, res) => {
    const { cliente_id, plano_id, data_inicio, data_fim, ativo } = req.body;

    if (!cliente_id || !plano_id || !data_inicio || !data_fim) {
        return res.status(400).json({ erro: 'Campos obrigatórios em falta.' });
    }

    const sql = `
        INSERT INTO inscricoes (cliente_id, plano_id, data_inicio, data_fim, ativo)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [cliente_id, plano_id, data_inicio, data_fim, ativo ?? 1], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao criar inscrição.' });
        return res.json({ mensagem: 'Inscrição criada com sucesso!', id: result.insertId });
    });
});

// EDITAR INSCRIÇÃO
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { cliente_id, plano_id, data_inicio, data_fim, ativo } = req.body;

    const sql = `
        UPDATE inscricoes
        SET cliente_id=?, plano_id=?, data_inicio=?, data_fim=?, ativo=?
        WHERE id=?
    `;

    db.query(sql, [cliente_id, plano_id, data_inicio, data_fim, ativo, id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao editar inscrição.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Inscrição não encontrada.' });

        return res.json({ mensagem: 'Inscrição atualizada com sucesso!' });
    });
});

// APAGAR INSCRIÇÃO
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM inscricoes WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao apagar inscrição.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Inscrição não encontrada.' });

        return res.json({ mensagem: 'Inscrição apagada com sucesso!' });
    });
});

module.exports = router;
