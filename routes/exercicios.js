const express = require('express');
const router = express.Router();
const db = require('../config/db');

// LISTAR EXERCÍCIOS
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM exercicios';

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro ao obter exercícios.' });
        return res.json(results);
    });
});

// CRIAR EXERCÍCIO
router.post('/', (req, res) => {
    const { nome, grupo_muscular, descricao, video_url } = req.body;

    if (!nome) {
        return res.status(400).json({ erro: 'Nome é obrigatório.' });
    }

    const sql = `
        INSERT INTO exercicios (nome, grupo_muscular, descricao, video_url)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [nome, grupo_muscular, descricao, video_url], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao criar exercício.' });
        return res.json({ mensagem: 'Exercício criado com sucesso!', id: result.insertId });
    });
});

// EDITAR EXERCÍCIO
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { nome, grupo_muscular, descricao, video_url } = req.body;

    const sql = `
        UPDATE exercicios
        SET nome=?, grupo_muscular=?, descricao=?, video_url=?
        WHERE id=?
    `;

    db.query(sql, [nome, grupo_muscular, descricao, video_url, id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao editar exercício.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Exercício não encontrado.' });

        return res.json({ mensagem: 'Exercício atualizado com sucesso!' });
    });
});

// APAGAR EXERCÍCIO
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM exercicios WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro ao apagar exercício.' });
        if (result.affectedRows === 0) return res.status(404).json({ erro: 'Exercício não encontrado.' });

        return res.json({ mensagem: 'Exercício apagado com sucesso!' });
    });
});

module.exports = router;
