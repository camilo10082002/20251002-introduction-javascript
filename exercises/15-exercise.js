const coche = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    info() {
        return this.marca + " " + this.modelo + "(" + this.año + ")";
    }

};
console.log(coche.info());

// se utiliza this para acceder a las propiedades dentro del objeto