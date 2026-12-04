const mongoose = require('mongoose')
const Producto = require('../models/Producto')

const ObtenerProductos = async(req, res) => {

    try {
        
        const productos = await Producto.find()
        res.json(productos)

    } catch (error) {
        
        return res.status(500).json({mensaje: 'Error consultando los productos'})

    }

}

const ObtenerProductoPorId = async (req,res) => {

   try {
    
    const {id} = req.params
    const producto = await Producto.findById(id)

    if(!producto){

        return res.status(404).json({mensaje: 'producto no encontrado'})
    }

    res.json(producto)

   } catch (error) {
         if(error.name === 'CastError'){
        return res.status(400).json({
            mensaje: 'Id no valido'
        })
    }

    return res.status(500).json({ mensaje: 'Error consultando el producto'
    })
   }

}


const CrearProducto = async(req, res) => {

    const {nombre, descripcion, precio} = req.body || {}
    const precioANumerico = parseFloat(precio)

    if(!nombre || !descripcion || isNaN(precioANumerico) || precioANumerico <= 0)
    {
        return res.status(400).json({mensaje: 'La peticion tiene campos vacios'})
    }

     try
     {

       const producto = await Producto.create({
        nombre,
        descripcion,
        precio: precioANumerico
       })

       res.status(201).json({mensaje: 'producto creado', producto})

    }
    catch(error){

        
    if(error.name === 'ValidationError'){
        return res.status(400).json({
            mensaje: 'Datos del producto invalidos'
        })
    }

    return res.status(500).json({
        mensaje: 'Error al crear el producto'
    })

    }
    
}


const EliminarProducto = async (req, res) =>{

    const {id} = req.params

     try {
        // Buscamos el producto y lo eliminamos de MongoDB
        const producto = await Producto.findByIdAndDelete(id)

        // Si no existe, avisamos que no encontramos el producto
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        // Confirmamos que se eliminó correctamente
        res.json({ mensaje: 'Producto eliminado' })

    } catch (error) {

        // Si ocurre algún problema, devolvemos el mensaje de error
        if(error.name === 'CastError'){
        return res.status(400).json({
            mensaje: 'Id no valido'
        })
        }

        return res.status(500).json({
        mensaje: 'No se pudo eliminar'
        })
     }

}


const ActualizarProducto = async(req, res) => {

    const { id } = req.params
    const {nombre, descripcion, precio} = req.body || {}

    const precioANumerico = parseFloat(precio)

    if(!nombre || !descripcion || isNaN(precioANumerico) || precioANumerico <= 0)
    {
        return res.status(400).json({mensaje: 'La peticion tiene campos vacios o datos invalidos'})
    }

    try {

        const producto = await Producto.findByIdAndUpdate(id,
            {
                nombre,
                descripcion,
                precio: precioANumerico
            },
            { new: true, runValidators: true }
        )

        if(!producto) {
            return res.status(404).json({mensaje: 'Producto no encontrado'})
        }

        res.status(200).json({
            mensaje: 'Producto actualizado',
            producto
        })

    }
    catch(error) {

         if(error.name === 'CastError' ||
       error.name === 'ValidationError'){

        return res.status(400).json({
            mensaje: 'Datos del producto invalidos'
        })
    }

    return res.status(500).json({
        mensaje: 'Error al actualizar el producto'
    })

    }
}

module.exports = {
    
    ObtenerProductos,
    ObtenerProductoPorId,
    CrearProducto,
    ActualizarProducto,
    EliminarProducto
}