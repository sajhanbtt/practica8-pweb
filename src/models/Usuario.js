const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },

    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/,'Introduce un correo válido']
    },

    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria'],
        minlength: [6, 'La contraseña debe tener al menos 6 caracteres'],
        select: false
    }
})

// Genera el hash antes de guardar una contraseña nueva o modificada.
usuarioSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return
    }

    this.password = await bcrypt.hash(this.password, 10)
})

// Compara la contraseña recibida con el hash almacenado.
usuarioSchema.methods.compararPassword = async function (passwordEscrita) {
    return await bcrypt.compare(passwordEscrita, this.password)
}

const Usuario = mongoose.model('Usuario', usuarioSchema)

module.exports = Usuario