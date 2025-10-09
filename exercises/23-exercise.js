const numeros = [3, 5, 7, 9, 11];

const encontrado = numeros.find(function(num) {
  return num === 7;
});

if (encontrado !== undefined) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}

//El metodo .find() recorre el arreglo y devuelve el primer elemento que cumpla con la condicion.