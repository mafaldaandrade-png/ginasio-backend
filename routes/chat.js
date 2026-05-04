const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const db = require('../config/db');

// Storage com caminhos absolutos (Windows-friendly)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const isImage = file.mimetype.startsWith('image/');
        const folder = isImage ? 'uploads/imagens' : 'uploads/videos';

        // Caminho absoluto: ginasio-backend/uploads/imagens ou videos
        cb(null, path.join(__dirname, '..', folder));
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, unique + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Enviar mensagem com ficheiro (imagem ou vídeo)
router.post('/enviar', auth, upload.single('ficheiro'), (req, res) => {
    const { id_destinatario, conteudo } = req.body;
    const ficheiro = req.file ? req.file.filename : null;

    const sql = `
        INSERT INTO mensagens 
        (id_remetente, id_destinatario, conteudo, ficheiro, data_envio) 
        VALUES (?, ?, ?, ?, NOW())
    `;

    db.query(sql, [req.user.id, id_destinatario, conteudo, ficheiro], (err, result) => {
        if (err) {
            console.error("Erro ao enviar mensagem:", err);
            return res.status(500).json({ erro: 'Erro no servidor.' });
        }

        res.status(201).json({
            id: result.insertId,
            mensagem: 'Mensagem enviada com ficheiro.',
            ficheiro: ficheiro
        });
    });
});

module.exports = router;
