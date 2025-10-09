let a = [1,2,3];
let b = [1,2,3];

console.log(a === b); // false

// Explicación:
// En JavaScript, los arrays son objetos.
// Cuando usamos "===" se compara la referencia en memoria, no el contenido.
// Aunque ambos arreglos tengan los mismos valores, están guardados en lugares diferentes de la memoria.
// Por eso, a === b es false.