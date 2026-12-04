require('dotenv').config()

const express = require('express')
const conectarDB = require('./src/config/db')
const productoRoutes = require ('./src/routes/productoRoutes')
const authRoutes = require ('./src/routes/authRoutes')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

//Rutas principales
app.use('/auth', authRoutes)
app.use('/productos', productoRoutes)

//Rutas inexistentes
app.use((req, res) =>{
    res.status(404).json({mensaje: 'Ruta no encontrada'})
})

//Conexion BDD

conectarDB().then(()=>{

    app.listen(port, () => {
        console.log(`Corriendo en: http://localhost:${port}`)
    })

})