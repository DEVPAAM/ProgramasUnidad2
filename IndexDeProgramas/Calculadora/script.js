// seleccionamos los elementos que se encuentren dentro de nuestra pantalla
const screen = document.querySelector('.screen'); // la seleccionamos con querySelector despues del punto

/*hacemos las funciones: 
añadir numero a la pantalla*/
function addnumber(value){
    if (screen.textContent == '0'){
        screen.textContent = value // si el contenido de la pantalla es 0, lo reemplazamos con el valor del boton que seleccionemos
    } else {
        screen.textContent += value // si no es 0, añadimos el valor del boton que seleccionemos al final del contenido de la pantalla
    }
}

//funcion de borrar pantalla
function deleteInfo (){
    screen.textContent = '0' // al borrar, el contenido de la pantalla vuelve a ser 0
}

//funcion para calcular
function evaluateInfo(){
    try {
        screen.textContent = eval(screen.textContent.replace('X', '*')) /* eval evalua el contenido de la pantalla y lo caclula como una expresion matematica
        la X se reemplaza por * para que java lo entienda como multiplicacion*/
        } catch (error) {
        screen.textContent = 'OPERACION NO VALIDA'
    }
}

//iterar en los botones
document.querySelectorAll('.button').forEach( button => { /*seleccionamos todos los botones con querySelectorAll y usamos forEach por cada boton
    queremos ejecutar una funcion*/
    button.addEventListener('click', () => { /* cuando hagamos click en los botones queremos que se
        ejecute una funcion*/ 
        const value = button.textContent // creamos una constante que sera el contenido de texto del boton que pulsemos

        //hacemos un condicional para saber que boton hemos pulsado
        if (value == 'DE') {
            deleteInfo() // si el valor del boton es DE, se ejecuta la funcion deleteInfo
        } else if (value == '=') {
            evaluateInfo() // si el valor del boton es =, se ejecuta la funcion evaluateInfo
        } else {
            addnumber(value) /*si no es ninguno de los dos, se ejecuta la funcion addnumber cuando pulsemos cualquier otro boton
        tenemos que agregar value que accede al contenido de los botones*/
        }
    })
})