//constante de verificacion de los elementos
const calcularBtn = document.getElementById('calcular');
const resultadoElement = document.getElementById('resultado');

if (calcularBtn && resultadoElement) {
    calcularBtn.addEventListener('click', function() {
        const numero = parseFloat(document.getElementById('numero').value);
        
        if (isNaN(numero)) {
            resultadoElement.textContent = 'Por favor ingresa un número válido';
            resultadoElement.style.color = 'red';
        } else {
            const cuadrado = numero * numero;
            resultadoElement.textContent = `El cuadrado de ${numero} es: ${cuadrado}`;
            resultadoElement.style.color = 'green';
        }
    });
} else {
    console.error('No se encontraron los elementos necesarios');
}