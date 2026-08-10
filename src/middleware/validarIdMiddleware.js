const validator = require('validator');

function validarIdMiddleware(req, res, next) {
    const { id } = req.params;

    if (!validator.isUUID(id)) {
        return res.status(400).json({ erro: "Informe um UUID válido!" });
    }

    next();
}


module.exports = validarIdMiddleware;