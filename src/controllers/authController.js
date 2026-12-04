const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')


//Metodo de generar token
const generarToken = (id) =>{
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    })
}

//Post de registra usuario
const RegistrarUsuario = async (req, res) => {

    const {nombre, email, password} = req.body || {}

    //validaciones
    if(!nombre || !email || !password){

        return res.status(400).json({mensaje: 'Error al registrar el usuario'})
    }

    try {
        
        const usuario = await Usuario.create({

            nombre,
            email,
            password

        })

        //Respuesta
          return res.status(201).json({mensaje: 'Usuario registrado correctamente', usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            },
            token: generarToken(usuario._id)
        })

    } catch (error) {

        //Verificar si el correo ya esta en uso
        if(error.code === 11000){
        return res.status(409).json({mensaje: 'Correo ya registrado'})
    }

    if(error.name === 'ValidationError'){
        return res.status(400).json({mensaje: 'Datos del usuario invalidos'})
    }

    return res.status(500).json({mensaje: 'Error al registrar el usuario'})
        
    }

}

//Endpoint de login
const IniciarSesion = async (req, res) => {

    const {email, password} = req.body || {}

    //Validacion
    if(!email || !password){

        return res.status(400).json({mensaje: 'La peticion tiene campos vacios'})
    }
    
    try {
        
        const usuario = await Usuario.findOne({email: email.toLowerCase()})
        .select('+password')

        if(!usuario || !(await usuario.compararPassword(password))) {
            return res.status(401).json({mensaje: 'Credenciales incorrectas'})
        }

        res.json({
            mensaje: 'Inicio de sesion exitoso',
            usuario: {id: usuario._id, nombre: usuario.nombre, email: usuario.email},
            token: generarToken(usuario._id)
        })
    } catch (error) {
        
        res.status(500).json('Error al iniciar sesión')

    }


}

//Exportaciones de los metodos
module.exports = {RegistrarUsuario, IniciarSesion}