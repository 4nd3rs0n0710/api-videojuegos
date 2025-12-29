const express = require('express');
const cors = require('cors');
require('dotenv').config();
const {probarConexion, pool} = require('./configuracion/database');
const { 
    obtenerVideojuegos,
    obtenerVideojuegoPorID,
    crearVideojuego,
    actualizarVideojuego,
    eliminarVideojuego } = require('./controllers/videojuegoscontrollers');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=> {
    res.send('¡Servidor funcionando y conectado a la base de datos!');
});

app.get('/api/videojuegos', obtenerVideojuegos);
app.get('/api/videojuegos/:id', obtenerVideojuegoPorID);
app.post('/api/videojuegos', crearVideojuego);
app.put('/api/videojuegos/:id', actualizarVideojuego);
app.delete('/api/videojuegos/:id', eliminarVideojuego);

const iniciarServidor = async ()=> {
    try {
        
        await probarConexion();

        app.listen(port, ()=>{
            console.log(`Servidor corriendo en http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message);
    }
}

iniciarServidor();