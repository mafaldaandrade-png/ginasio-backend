const express = require('express');
const router = express.Router();
const db = require('../config/db');

// LISTAR PAGAMENTOS
router.get('/', (req, res) => {
    const sql = `
        SELECT pg.*, c.nome AS nome_cliente, p.nome AS nome_plano
        FROM pagamentos pg
                 JOIN clientes c ON pg.cliente_id = c.id
                 JOIN planos p ON pg.plano_id = p.id
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro ao obter pagamentos.' });
        return res.json(results);
    });
});

// CRIAR PAGAMENTO
router.post('/', (req, res) => {
    const { cliente_id, plano_id, valor, metodo } = req.body;

    if (!cliente_id || !plano_id || !valor || !metodo) {
        return res.status(400).json({ erro: 'Campos obrigatórios em falta.' });
    }

    const sql = `
        INSERT INTO pagamentos (cliente_id, plano_id, valor, metodo)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [cliente_id, plano_id, valor, metodo], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao registar pagamento.' });
        return res.json({ mensagem: 'Pagamento registado com sucesso!', id: result.insertId });
    });
});

// APAGAR PAGAMENTO
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM pagamentos WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao apagar pagamento.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Pagamento não encontrado.' });

        return res.json({ mensagem: 'Pagamento apagado com sucesso!' });
    });
});

module.exports = router;
