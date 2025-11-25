// Constante para el límite máximo de caracteres
const MAX_CHARS = 250;

// Seleccionar el área de texto y el contenedor para manipular el borde
const container = document.querySelector('.example-box');
const textareaFuncional = document.getElementById('textarea-functional');
const counterFuncional = document.getElementById('counter-functional');

// Función principal para actualizar la interfaz
function updateCountAndStyle() {
    const currentLength = textareaFuncional.value.length;
    
    // 1. Actualizar el contador dinámicamente
    counterFuncional.textContent = `${currentLength}/${MAX_CHARS}`;
    
    // 2. Verificar el límite y aplicar estilos (contenedor en rojo)
    if (currentLength >= MAX_CHARS) {
        container.classList.add('limit-reached');
        counterFuncional.style.color = 'red';
    } else {
        container.classList.remove('limit-reached');
        counterFuncional.style.color = '#444'; // Color normal
    }
}

// 3. Manejar el evento de entrada para la cuenta en vivo y la restricción
textareaFuncional.addEventListener('input', () => {
    let value = textareaFuncional.value;
    
    // Impedir que el usuario introduzca más caracteres
    if (value.length > MAX_CHARS) {
        // Truncar el valor al máximo permitido (250)
        textareaFuncional.value = value.substring(0, MAX_CHARS);
    }
    
    // Actualizar la visualización (contador y color)
    updateCountAndStyle();
});

// Inicializar el contador al cargar
updateCountAndStyle();