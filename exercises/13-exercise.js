const numeros = [1,2,3,4,5,6];

const resultado = numeros.map((num) => {
    if (num % 2 === 0){
        return num * 2;
    } else {
        return num;
    }
});
console.log(resultado);

// Se utiliza .map() para que recorra cada elemento del arreglo y devuelva un nuevo arreglo con resultados