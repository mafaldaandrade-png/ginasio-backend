const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');

app.use(cors());
app.use(express.json());

// servir ficheiros estáticos (imagens/vídeos)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// LOGIN
app.use('/login', require('./routes/login'));

// CRUDs principais
app.use('/clientes', require('./routes/clientes'));
app.use('/funcionarios', require('./routes/funcionarios'));
app.use('/planos', require('./routes/planos'));
app.use('/inscricoes', require('./routes/inscricoes'));
app.use('/pagamentos', require('./routes/pagamentos'));
app.use('/exercicios', require('./routes/exercicios'));
app.use('/treinos', require('./routes/treinos'));
app.use('/treino_exercicios', require('./routes/treino_exercicios'));
app.use('/treino_concluido', require('./routes/treino_concluido'));
app.use('/progresso', require('./routes/progresso'));
app.use('/mensagens', require('./routes/mensagens'));
app.use('/notificacoes', require('./routes/notificacoes'));
app.use('/chat', require('./routes/chat'));

app.listen(3000, () => {
    console.log('Servidor a correr na porta 3000');
});
