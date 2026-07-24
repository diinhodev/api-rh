function validarIdMiddleware(req, res,next){
    const {id} = req.params;
    const idNumber = Number(id);
    if(Number.isNaN(idNumber) || idNumber <= 0){
        return res.status(400).json({
            erro : "Informe um ID válido."
        })
    }
    next();
}


module.exports = validarIdMiddleware;