let notas = [3.5, 4.0, 2.8, 5.0, 4.2];
let suma = 0;

for (let i = 0; i < notas.length; i++){
    suma += notas[i];
}

let promedio = suma / notas.length;

console.log("las notas son: " + notas);
console.log("el promedio es: " + promedio);

//suma += notas[i], suma cada nota a la variable acumuladora.
// let promedio = suma / notas.length; divide la suma de las notas por la cantidad de notas que hay