const fs = require('fs')

const registar = [];

fs.writeFileSync('citas.json', JSON.stringify(registar) )

//crea el archivo citas.json

const { registrar, leer } = require('./operaciones.js');  

// Importar las funciones del archivo operaciones

const operacion = process.argv[2]; // "registrar" o "leer"

let nombre = process.argv[3];
let edad = process.argv[4];
let animal = process.argv[5];
let color = process.argv[6];
let enfermedad = process.argv[7];


if (operacion === "registrar") {
    registrar(nombre, edad, animal, color, enfermedad);
} else if (operacion === "leer") {
    leer();
} else {
    console.log("Operación no válida. Usa 'registrar' o 'leer'.");
}

// node index.js registrar Benito "2 años" perro blanco vomitos
// node index.js registrar Julieta "6 años" perro amarillo moquilo