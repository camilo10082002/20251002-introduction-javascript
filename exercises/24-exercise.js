const valores = [10, 20, 30, 40];

const sumaTotal = valores.reduce(function(acumulador, valorActual) {
  return acumulador + valorActual;
}, 0);

console.log("Valores:", valores);
console.log("Suma total:", sumaTotal);

//se utiliza .reduce() ya que recorre todo el arreglo y acumula un resultado en una variable.