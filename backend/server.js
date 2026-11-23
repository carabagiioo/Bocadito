
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const recipesRouter = require('./routes/recipes');

app.use(express.json());

// Rutas de recetas
app.use('/recipes', recipesRouter);

// Ruta no encontrada
app.use((req, res) => {
    res.status(404).json({message: 'Ruta no encontrada.'});
});

// Manejo de errores
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({message: 'JSON inválido.'});
    }

    console.error(err);
    res.status(500).json({message: 'Error interno del servidor.'});
});

// Conexión a MongoDB e inicio del servidor
const port = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Conectado a MongoDB');
        app.listen(port, () => {
            console.log(`Bocado en http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.log('Error al conectar con MongoDB:', err.message);
    });
