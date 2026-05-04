function apenasFuncionarios(req, res, next) {
    if (!req.user || req.user.tipo !== 'funcionario') {
        return res.status(403).json({ erro: 'Apenas funcionários podem aceder.' });
    }
    next();
}

function apenasClientes(req, res, next) {
    if (!req.user || req.user.tipo !== 'cliente') {
        return res.status(403).json({ erro: 'Apenas clientes podem aceder.' });
    }
    next();
}

module.exports = {
    apenasFuncionarios,
    apenasClientes
};
