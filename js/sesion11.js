let compra = parseInt(prompt("Ingrese el monto de su compra:"));
if (compra  >= 100000) {
    compra = compra - compra * 0.10
    alert("Felicidades, tienes un 10% de descuento. El total a pagar es: " + compra);
} 
else {
    alert("El total a pagar es: " + compra);
}

//* EJERCICIO 4* //
let entero= Math.floor(Math.random()*10);
let numero = parseInt(prompt("Adivina el número entre 1 y 10"));
if (numero === entero) {
    alert("Felicidades, adivinaste el número");
//aqui comparas los dos numeros
}
    else {
    alert("Lo siento, el número era " + entero);
}

    
    
    
I