const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const JWT_SECRET = 'segredo_muito_secreto';


// ======================================================
//   LOGIN FUNCIONÁRIOS
// ======================================================
router.post('/loginFuncionario', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ erro: 'Email e password são obrigatórios.' });
    }

    const sql = "SELECT * FROM funcionarios WHERE email = ? AND ativo = 1";

    db.query(sql, [email], (err, results) => {
        if (err) {
            console.error("ERRO NO LOGIN FUNCIONÁRIO:", err);
            return res.status(500).json({ erro: 'Erro no servidor.' });
        }

        if (results.length === 0) {
            return res.status(400).json({ erro: 'Credenciais inválidas.' });
        }

        const user = results[0];

        const passwordOk = bcrypt.compareSync(password, user.password);
        if (!passwordOk) {
            return res.status(400).json({ erro: 'Credenciais inválidas.' });
        }

        // 🔥 CORREÇÃO IMPORTANTE → adicionar tipo: "funcionario"
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                cargo: user.cargo,
                tipo: "funcionario"
            },
            JWT_SECRET,
            { expiresIn: '8h' }
        );

        return res.json({
            mensagem: 'Login efetuado com sucesso.',
            token
        });
    });
});


// ======================================================
//   LOGIN CLIENTES
// ======================================================
router.post('/loginCliente', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ erro: 'Email e password são obrigatórios.' });
    }

    const sql = "SELECT * FROM clientes WHERE email = ? AND ativo = 1";

    db.query(sql, [email], (err, results) => {
        if (err) {
            console.error("ERRO NO LOGIN CLIENTE:", err);
            return res.status(500).json({ erro: 'Erro no servidor.' });
        }

        if (results.length === 0) {
            return res.status(400).json({ erro: 'Credenciais inválidas.' });
        }

        const cliente = results[0];

        const passwordOk = bcrypt.compareSync(password, cliente.password);
        if (!passwordOk) {
            return res.status(400).json({ erro: 'Credenciais inválidas.' });
        }

        const token = jwt.sign(
            {
                id: cliente.id,
                email: cliente.email,
                tipo: "cliente"
            },
            JWT_SECRET,
            { expiresIn: '8h' }
        );

        return res.json({
            mensagem: 'Login efetuado com sucesso.',
            token
        });
    });
});


module.exports = router;
