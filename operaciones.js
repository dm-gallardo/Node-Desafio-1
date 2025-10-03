const fs = require('fs');

let citas = [];

function leer() {
    const data = fs.readFileSync('citas.json', 'utf8');
    citas = JSON.parse(data);
    console.log("Citas registradas:", citas);
}



// Función para registrar una nueva cita

function registrar(nombre, edad, animal, color, enfermedad) {
    const nuevosDatos = { nombre, edad, animal, color, enfermedad };
    citas.push(nuevosDatos);
    fs.writeFileSync('citas.json', JSON.stringify(citas));
}



module.exports = { registrar, leer };