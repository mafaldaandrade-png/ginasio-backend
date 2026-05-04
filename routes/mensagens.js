const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Enviar mensagem (cliente ou funcionário)
router.post('/', auth, (req, res) => {
    const { id_destinatario, conteudo } = req.body;

    const sql = "INSERT INTO mensagens (id_remetente, id_destinatario, conteudo, data_envio) VALUES (?, ?, ?, NOW())";
    db.query(sql, [req.user.id, id_destinatario, conteudo], (err, result) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.status(201).json({ id: result.insertId, mensagem: 'Mensagem enviada.' });
    });
});

// Listar conversa entre dois utilizadores
router.get('/conversa/:id_outro', auth, (req, res) => {
    const { id_outro } = req.params;

    const sql = `
        SELECT * FROM mensagens
        WHERE (id_remetente = ? AND id_destinatario = ?)
           OR (id_remetente = ? AND id_destinatario = ?)
        ORDER BY data_envio ASC
    `;
    db.query(sql, [req.user.id, id_outro, id_outro, req.user.id], (err, results) => {
        if (err) return res.status(500).json({ erro: 'Erro no servidor.' });
        res.json(results);
    });
});

module.exports = router;
