const express = require('express')
const verificarToken = require('../middlewares/auth')
const {RegistrarUsuario, IniciarSesion} = require('../controllers/authController')

const router = express.Router()

router.post('/registro', RegistrarUsuario)
router.post('/login', IniciarSesion)

module.exports = router