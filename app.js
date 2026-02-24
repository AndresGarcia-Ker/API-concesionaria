const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let clientes = [];
let vehiculos = [];
let ventas = [];

app.get('/api/clientes', (req, res) => {
    res.json(clientes);
});

app.post('/api/clientes', (req, res) => {
    const cliente = req.body;
    clientes.push(cliente);
    res.status(201).json(cliente);
});

app.get('/api/vehiculos', (req, res) => {
    res.json(vehiculos);
});

app.post('/api/vehiculos', (req, res) => {
    const vehiculo = req.body;
    vehiculos.push(vehiculo);
    res.status(201).json(vehiculo);
});

app.get('/api/ventas', (req, res) => {
    res.json(ventas);
});

app.post('/api/ventas', (req, res) => {
    const venta = req.body;
    ventas.push(venta);
    res.status(201).json(venta);
});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});