//validacion de id del empleado
document.getElementById("idEmpleado").addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-Z0-9]/g, "");
});

//validacion de nombre del empleado, agrega mayus al inicio de cadaq nombre
document.getElementById("nombre").addEventListener("input", function () {
    this.value = this.value
        .toLowerCase()
        .replace(/\b\w/g, function (letra) {
            return letra.toUpperCase();
        });
});

// config inicial
document.addEventListener('DOMContentLoaded', function() {
    // Fijar costo por hora a 200 y solo lectura
    const costoHoraInput = document.getElementById('costoHora');
    costoHoraInput.value = '200';
    costoHoraInput.setAttribute('readonly', true);
    
    // campos calculados solo lectura
    ['horasNormales', 'horasExtra', 'subtotal', 'istp', 'montoPagar'].forEach(id => {
        document.getElementById(id).setAttribute('readonly', true);
    });
    
    // disable/deshabilitar botón calcular antes de ingresar los datos
    document.getElementById('calcular').disabled = true;
    
    //event listeners para validacion en tiempo real
    document.getElementById('idEmpleado').addEventListener('input', validarCamposEnTiempoReal);
    document.getElementById('nombre').addEventListener('input', validarCamposEnTiempoReal);
    document.getElementById('horasTrabajadas').addEventListener('input', validarCamposEnTiempoReal);
});

// validar campos para habilitar/deshabilitar botón calcular
function validarCamposEnTiempoReal() {
    const idEmpleado = document.getElementById('idEmpleado').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const horasTrabajadas = document.getElementById('horasTrabajadas').value.trim();
    
    const calcularBtn = document.getElementById('calcular');
    
    if (idEmpleado !== '' && nombre !== '' && horasTrabajadas !== '') {
        calcularBtn.disabled = false;
    } else {
        calcularBtn.disabled = true;
    }
}

// validar campos antes de calcular
function validarCampos() {
    const idEmpleado = document.getElementById('idEmpleado').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const horasTrabajadas = parseFloat(document.getElementById('horasTrabajadas').value);

    // validación id no debe de estar vacio
    if (idEmpleado === '') {
        alert('Por favor ingrese el ID del empleado.');
        return false;
    }

    // vlidacion del nombre no debe estar vacio
    if (nombre === '') {
        alert('Por favor ingrese el nombre del empleado.');
        return false;
    }

    // validacion horas trabajadas: debe ser un número positivo evidentemente xd
    if (isNaN(horasTrabajadas) || horasTrabajadas < 0) {
        alert('Por favor ingrese un número válido de horas trabajadas.');
        return false;
    }

    return true;
}

// calcular y rellenar los campos
function calcularCampos() {
    const horasTrabajadas = parseFloat(document.getElementById('horasTrabajadas').value) || 0;
    const costoHora = 200;

    // horas normales y extra
    const horasNormales = Math.min(horasTrabajadas, 40);
    const horasExtra = Math.max(horasTrabajadas - 40, 0);

    // subtotal
    const subtotal = (horasNormales * costoHora) + (horasExtra * costoHora * 2);

    // ISTP (del 10%)
    const istp = subtotal * 0.10;

    // monto a pagar
    const montoPagar = subtotal - istp;

    // Rellenar campos bloqueados
    document.getElementById('horasNormales').value = horasNormales;
    document.getElementById('horasExtra').value = horasExtra;
    document.getElementById('subtotal').value = subtotal.toFixed(2);
    document.getElementById('istp').value = istp.toFixed(2);
    document.getElementById('montoPagar').value = montoPagar.toFixed(2);
}

// listener para botón calcular. Este nos valida si se debe de calcular en tiempo real para ahora si
// calcular los campos
document.getElementById('calcular').addEventListener('click', function() {
    if (validarCampos()) {
        calcularCampos();
    }
});

// listener para limpiar campos
document.getElementById('limpiar').addEventListener('click', function() {
    document.getElementById('idEmpleado').value = '';
    document.getElementById('nombre').value = '';
    document.getElementById('horasTrabajadas').value = '';
    document.getElementById('horasNormales').value = '';
    document.getElementById('horasExtra').value = '';
    document.getElementById('subtotal').value = '';
    document.getElementById('istp').value = '';
    document.getElementById('montoPagar').value = '';
    
    // deshabilitar boton calcular despues de limpiar
    document.getElementById('calcular').disabled = true;
});