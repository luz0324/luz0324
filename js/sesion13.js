//Crear una funcion
function saludo (nombre) {
    console.log(nombre,"Hola como estas " );
}
let nom = prompt("Ingrese su nombre");
console.log(saludo(nom));

//funcion sumar
function sumar (num1,num2) {
    return num1 + num2;
}
console.log(sumar(2,7));

//funcion calculadora 
let numero1=15
let numero2=20
let resultado
function realizarOperacion(numero1,numero2,operacion) {
    if (operacion === "sumar") {
        resultado= numero1 + numero2;
        return resultado;
 
    }
   
    else if (operacion === "restar") {
        resultado= numero1 - numero2;
        return resultado;

    }
    else if (operacion === "multiplicar") {
        resultado= numero1 * numero2;
        return resultado;
    }
    else if (operacion === "dividir") 
        if (numero2== 0) {
        console.log("la division entre 0 no se puede ");
    }
    else {
        resultado= numero1 / numero2;
        return resultado;
    } 
    else {
        console.log("elige una operacion valida");
    }
}
operacion= prompt("elige una operacion a realizar suma, resta, multiplicasion o dividision. si deseas salir ");
while (operacion != "salir") {
    numero1= parseInt(prompt("ingresa el primer numero"));
    numero2= parseInt(prompt("ingresa el segundo numero"));
    console.log("el resultado de la", operacion, "es" , realizarOperacion(numero1,numero2,operacion));
    operacion= prompt("elige una operacion a realizar suma, resta, multiplicasion o division. si deseas salir ");
}
operacion= prompt("elige una operacion a realizar suma, resta, multiplicasion o dividision. si deseas salir ");