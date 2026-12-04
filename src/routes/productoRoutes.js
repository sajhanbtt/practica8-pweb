const express = require('express')
const verificarToken = require('../middlewares/auth')

//importar moduos

const {
    ObtenerProductos,
    ObtenerProductoPorId,
    CrearProducto,
    ActualizarProducto,
    EliminarProducto
} = require('../controllers/productoController')

const router = express.Router()

//Rutas sin token

router.get('/', ObtenerProductos)
router.get('/:id', ObtenerProductoPorId)

//rutas con token

router.post('/', verificarToken, CrearProducto)
router.put('/:id', verificarToken, ActualizarProducto)
router.delete('/:id', verificarToken, EliminarProducto)

module.exports = router