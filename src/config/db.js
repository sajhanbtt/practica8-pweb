const mongoose = require('mongoose')

const conectarDB = async () => {
    try {
        
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('conectando a la DB')

    } catch (error) {
        
        console.error('Error a la hora de conectar a la base de datos: ', error.message)
        process.exit(1)

    }
}

module.exports = conectarDB