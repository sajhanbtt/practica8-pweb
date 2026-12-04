const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

const verificarToken = async (req, res, next) => {

    const  authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')){

        return res.status(401).json({mensaje: 'Token no proporcionado'})

    }

    const token = authHeader.split(' ')[1]

    try {
        
        const payload = jwt.verify(token, process.env.JWT_SECRET)

        const usuario = await Usuario.findById(payload.id)

        if(!usuario){
            return res.status(401).json({mensaje: 'El usuario del token no existe'})
        }

        req.usuario = usuario
        next()

    } catch (error) {
        res.status(401).json({mensaje: 'Token invalido'})
    }

}

module.exports = verificarToken