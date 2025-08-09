let listaNumerosSorteados = []; // creamos una lista para que no se repita el numero aleatorio de manera consecutiva
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();
let intentos = 1 //incializamoa un contador para intentos



//asignamos parametros a la funcion
function asignarTextoElemento(elemento,texto){

    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

    console.log(intentos);
    console.log(numeroSecreto);
    console.log(numeroSecreto === numeroDeUsuario); // === es para comparar tanto el valor como el tipo de dato
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`acertaste el número! en ${intentos} ${intentos === 1 ? 'intento':'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        // cuando el usuario no acerte
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El numero es menor!');
        } else {
            asignarTextoElemento('p','El numero es mayor!');
        }
    intentos++; //cada vez que el usuario no acierte, el contador de intentos será +1
    limpiarCaja();
    }
}

//funcion que limpie el juego
function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';

}

function generarNumeroSecreto() {
    let numeroGenerado =  Math.floor((Math.random()*numeroMaximo)+1);
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
    } else {
        // si el numero generado esta incluido en la lista
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

//crear funcion para las condiciones iniciales
function condicionesInicial(){
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número entre 1 - ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar la caja
    limpiarCaja();

    
    condicionesInicial();
        //indicar mensaje de intervalo de numeros
        //generar nuevo numero aleatorio
        //inicializar el numero de intento

    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',true);
    
}

condicionesInicial();