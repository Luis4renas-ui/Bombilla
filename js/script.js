
/* ===== ESTADO GLOBAL DE LA APLICACIÓN ===== */
/** @type {Object} Estado de la bombilla */
const estadoBombilla = {
    encendida: false // false = apagada, true = encendida
};

/* ===== REFERENCIAS A ELEMENTOS DEL DOM ===== */
/**
 * @type {HTMLElement} Elemento HTML que representa la bombilla
 * @description El div que contiene la bombilla visual
 */
const bombilla = document.getElementById('bombilla');

/**
 * @type {HTMLButtonElement} Botón para encender la bombilla
 * @description Elemento HTML del botón "Encender"
 */
const btnEncender = document.getElementById('btnEncender');

/**
 * @type {HTMLButtonElement} Botón para apagar la bombilla
 * @description Elemento HTML del botón "Apagar"
 */
const btnApagar = document.getElementById('btnApagar');

/**
 * @type {HTMLElement} Elemento que muestra el estado actual
 * @description Párrafo que dice "Estado: Encendida" o "Estado: Apagada"
 */
const textoEstado = document.getElementById('estado');

/* ===== FUNCIONES PRINCIPALES ===== */

/**
 * Enciende la bombilla y actualiza su estado visual
 * 
 * @function encenderBombilla
 * @description Esta función cambia el estado de la bombilla a "encendida"
 *              y actualiza la interfaz para mostrar el cambio visualmente.
 *              Agrega la clase CSS "encendida" que activa los estilos de
 *              iluminación (color dorado, brillo, sombra).
 * 
 * @returns {void} No retorna nada
 * 
 * @example
 * // Llamar la función para encender la bombilla
 * encenderBombilla();
 */
function encenderBombilla() {
    // Cambiar el estado en el objeto global
    estadoBombilla.encendida = true;
    
    // Actualizar la interfaz visual
    actualizarUI();
}

/**
 * Apaga la bombilla y actualiza su estado visual
 * 
 * @function apagarBombilla
 * @description Esta función cambia el estado de la bombilla a "apagada"
 *              y actualiza la interfaz para mostrar el cambio visualmente.
 *              Remueve la clase CSS "encendida" para mostrar la bombilla oscura.
 * 
 * @returns {void} No retorna nada
 * 
 * @example
 * // Llamar la función para apagar la bombilla
 * apagarBombilla();
 */
function apagarBombilla() {
    // Cambiar el estado en el objeto global
    estadoBombilla.encendida = false;
    
    // Actualizar la interfaz visual
    actualizarUI();
}

/**
 * Actualiza la interfaz de usuario según el estado actual
 * 
 * @function actualizarUI
 * @description Esta función sincroniza la visualización con el estado
 *              actual de la bombilla. Se encarga de:
 *              1. Agregar/remover la clase "encendida" del elemento bombilla
 *              2. Actualizar el texto que muestra el estado actual
 *              
 *              Esta es una función crítica que se llama siempre que
 *              cambia el estado de la bombilla.
 * 
 * @returns {void} No retorna nada
 * 
 * @example
 * // Esta función es llamada automáticamente por encenderBombilla()
 * // y apagarBombilla(), pero también puede llamarse manualmente
 * actualizarUI();
 */
function actualizarUI() {
    // Condicional: si la bombilla está encendida
    if (estadoBombilla.encendida) {
        // Agregar la clase CSS "encendida" para mostrar estilos de iluminación
        bombilla.classList.add('encendida');
        
        // Actualizar el texto que muestra el estado
        textoEstado.textContent = 'Estado: Encendida ✓';
        
        // Log para debugging (ayuda durante desarrollo)
        console.log('💡 Bombilla encendida');
    } else {
        // La bombilla está apagada, remover la clase CSS "encendida"
        bombilla.classList.remove('encendida');
        
        // Actualizar el texto que muestra el estado
        textoEstado.textContent = 'Estado: Apagada ✕';
        
        // Log para debugging
        console.log('⚫ Bombilla apagada');
    }
}

/* ===== CONFIGURACIÓN DE EVENTOS (EVENT LISTENERS) ===== */

/**
 * Evento: Click en botón "Encender"
 * 
 * @description Cuando el usuario hace click en el botón "Encender",
 *              se ejecuta la función encenderBombilla()
 */
btnEncender.addEventListener('click', encenderBombilla);

/**
 * Evento: Click en botón "Apagar"
 * 
 * @description Cuando el usuario hace click en el botón "Apagar",
 *              se ejecuta la función apagarBombilla()
 */
btnApagar.addEventListener('click', apagarBombilla);

/**
 * Evento: Click directo en la bombilla (bonus interactividad)
 * 
 * @description Permite al usuario hacer click en la bombilla misma
 *              para alternar entre encendida y apagada.
 *              Esta es una función extra para mejorar la experiencia del usuario.
 */
bombilla.addEventListener('click', function() {
    // Si está encendida, apagar. Si está apagada, encender.
    if (estadoBombilla.encendida) {
        apagarBombilla();
    } else {
        encenderBombilla();
    }
});

/* ===== INICIALIZACIÓN ===== */

/**
 * Inicialización de la aplicación
 * 
 * @description Cuando se carga la página, ejecutamos esta función
 *              para asegurarnos de que la interfaz está sincronizada
 *              con el estado inicial (bombilla apagada).
 */
(function inicializar() {
    console.log('🚀 Aplicación Bombilla Interactiva iniciada');
    console.log('📝 Estado inicial: bombilla apagada');
    
    // Actualizar la interfaz al cargar
    actualizarUI();
    
    // Mensaje en consola para confirmación
    console.log('✅ Sistema listo para usar');
})();

/* ===== NOTA SOBRE BUENAS PRÁCTICAS ===== */

/*
   PRINCIPIOS APLICADOS EN ESTE CÓDIGO:
   
   1. LEGIBILIDAD: Nombres descriptivos para variables y funciones
   2. DOCUMENTACIÓN: JSDoc completo para cada función
   3. SEPARACIÓN DE RESPONSABILIDADES: Cada función hace una cosa bien
   4. ESTADO CENTRALIZADO: Un objeto para manejar todo el estado
   5. DRY (Don't Repeat Yourself): actualizarUI() centraliza cambios
   6. ACCESIBILIDAD: Botones con aria-labels en HTML
   7. CONSOLA DE DEBUG: console.log() para debugging
   8. SIN GLOBALS INNECESARIAS: Variables declaradas correctamente
   9. MANEJO DE EVENTOS: addEventListener en lugar de onclick
   10. VALIDACIÓN IMPLÍCITA: Lógica clara sin validaciones redundantes
*/
