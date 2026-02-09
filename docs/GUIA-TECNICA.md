# 🎓 Guía Técnica Educativa - Bombilla Interactiva

## Para Personas Aprendiendo Desarrollo Web

**Versión**: 1.0  
**Fecha**: 06/02/2026  
**Nivel**: Principiante - Intermedio

---

## 📚 Tabla de Contenidos

1. [Introducción](#introducción)
2. [Explicación del HTML](#explicación-del-html)
3. [Explicación del CSS](#explicación-del-css)
4. [Explicación del JavaScript](#explicación-del-javascript)
5. [Cómo Funciona Todo Junto](#cómo-funciona-todo-junto)
6. [Conceptos Clave Explicados](#conceptos-clave-explicados)
7. [Ejercicios de Práctica](#ejercicios-de-práctica)

---

## Introducción

### ¿Qué es este proyecto?

Este proyecto es una **aplicación web interactiva** que controla una bombilla virtual. Aunque parece simple, demuestra conceptos fundamentales del desarrollo web moderno:

- **HTML**: Estructura (esqueleto de la página)
- **CSS**: Estilos y diseño (la apariencia)
- **JavaScript**: Interactividad (hace que responda a clicks)

### ¿Por qué es importante?

Este proyecto te enseña a:
- ✅ Separar responsabilidades (HTML, CSS, JS)
- ✅ Manejar eventos del usuario (clicks)
- ✅ Manipular el DOM (cambiar elementos)
- ✅ Gestionar estado (saber si algo está encendido o apagado)
- ✅ Escribir código limpio y documentado

---

## Explicación del HTML

### Archivo: `index.html`

El HTML es como el **esqueleto** de tu página. Define la estructura y los elementos que verá el usuario.

### Partes Principales

#### 1. **Declaración DOCTYPE**
```html
<!DOCTYPE html>
```
Indica que es un documento HTML5 moderno.

#### 2. **Meta Tags Responsivos**
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**¿Qué hace?**
- `charset="UTF-8"`: Permite usar caracteres especiales (acentos, emojis)
- `viewport`: **CRÍTICO PARA MOBILE** - Hace que el sitio se vea bien en celulares

**Por qué es importante**: Sin la línea `viewport`, tu sitio se verá muy pequeño en móviles.

#### 3. **Elemento de la Bombilla**
```html
<div id="bombilla" class="bombilla">
    <div class="brillo"></div>
</div>
```

**Explicación línea por línea:**

| Elemento | Significado |
|----------|------------|
| `<div>` | Contenedor genérico |
| `id="bombilla"` | **ID único** - JavaScript lo busca por este nombre |
| `class="bombilla"` | **Clase CSS** - Aplica los estilos |
| `<div class="brillo">` | Elemento decorativo para el efecto de brillo |

**Diferencia ID vs CLASS:**
- `id`: Debe ser único (solo una bombilla)
- `class`: Puede repetirse (múltiples elementos)

#### 4. **Los Botones**
```html
<button id="btnEncender" class="boton boton-encender" type="button">
    ✓ Encender
</button>
```

**Desglose:**
- `<button>`: Es un botón clickeable
- `id="btnEncender"`: JavaScript lo identifica por este ID
- `class="boton boton-encender"`: Dos clases (una general, una específica)
- `type="button"`: No es un submit, solo un botón normal
- `aria-label="..."`: Accesibilidad para lectores de pantalla

### Estructura Semántica

```
<main>                    ← Contenedor principal de contenido
  <header>               ← Encabezado con título
  <section>              ← Sección con la bombilla
  <section>              ← Sección con botones
  <footer>               ← Pie de página
</main>
```

**¿Por qué es importante la semántica?**
- Mejor para SEO (posicionamiento en Google)
- Más accesible para personas con discapacidades
- Código más legible para otros desarrolladores

---

## Explicación del CSS

### Archivo: `css/styles.css`

CSS es el **artista** que pinta y decora la página.

### Concepto Clave: Variables CSS (Custom Properties)

```css
:root {
    --color-bombilla-encendida: #FFD700;
    --color-bombilla-apagada: #CCCCCC;
}
```

**¿Por qué variables CSS?**
- Cambiar un color en UN LUGAR en lugar de 10
- Reutilizar valores
- Código más mantenible

**Cómo usarlas:**
```css
.bombilla {
    background-color: var(--color-bombilla-apagada);
}

.bombilla.encendida {
    background-color: var(--color-bombilla-encendida);
}
```

### Selectores CSS Básicos

```css
/* Seleccionar por elemento */
body { ... }

/* Seleccionar por clase */
.bombilla { ... }

/* Seleccionar por ID */
#btnEncender { ... }

/* Seleccionar cuando tiene dos clases */
.bombilla.encendida { ... }

/* Seleccionar elemento dentro de otro */
.bombilla .brillo { ... }
```

### Transiciones Suaves

```css
.bombilla {
    transition: all 0.3s ease;
}
```

**Explicación:**
- `all`: Animar todas las propiedades que cambien
- `0.3s`: Duración de 300 milisegundos
- `ease`: Tipo de animación suave

**Antes (sin transición):**
```
Apagada ——> [CLIC] ——> Encendida (inmediato, abrupto)
```

**Después (con transición):**
```
Apagada ——> [CLIC] ——> ✨ ✨ ✨ ——> Encendida (suave, elegante)
```

### Animaciones CSS

```css
@keyframes parpadeo {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.bombilla.encendida {
    animation: parpadeo 0.3s ease;
}
```

**¿Qué hace?**
- `0%`: Tamaño normal
- `50%`: Crece 5% (1.05x)
- `100%`: Vuelve al tamaño normal

**Resultado**: La bombilla "late" un poquito cuando se enciende.

### Responsive Design con Media Queries

```css
/* Estilos para TODOS los tamaños */
.bombilla {
    width: 150px;
}

/* Estilos especiales para mobile */
@media (max-width: 767px) {
    .bombilla {
        width: 120px;  /* Más pequeña en móvil */
    }
}

/* Estilos especiales para desktop */
@media (min-width: 1024px) {
    .bombilla {
        width: 200px;  /* Más grande en desktop */
    }
}
```

**Mobile-First:**
```
Escribe para móvil primero
    ↓
Luego agrega media queries para tamaños más grandes
```

### Colores en CSS

```css
/* Diferentes formas de escribir colores */

/* Nombres (limitado) */
background: red;

/* Hexadecimal (6 dígitos, 16.7 millones de colores) */
background: #FFD700;  /* Oro */

/* RGB */
background: rgb(255, 215, 0);

/* HSL (Hue, Saturation, Lightness) */
background: hsl(51, 100%, 50%);

/* Con transparencia (alpha) */
background: rgba(0, 0, 0, 0.5);  /* Negro 50% transparente */
```

**Mejor opción**: Hexadecimal o HSL para control preciso.

### Flexbox (Centrar Elementos)

```css
body {
    display: flex;
    justify-content: center;    /* Centro horizontal */
    align-items: center;        /* Centro vertical */
    min-height: 100vh;          /* Altura = altura de pantalla */
}
```

**Antes (sin flexbox):**
```
[Elemento]
Arriba a la izquierda, difícil de centrar
```

**Después (con flexbox):**
```
[Elemento centrado perfectamente]
```

---

## Explicación del JavaScript

### Archivo: `js/script.js`

JavaScript es el **cerebro** que hace que todo sea interactivo.

### Paso 1: Guardar el Estado

```javascript
const estadoBombilla = {
    encendida: false  // Inicia apagada
};
```

**¿Por qué?**
- Necesitamos recordar si está encendida o apagada
- Sin esto, no sabríamos qué hacer al clickear

### Paso 2: Obtener Referencias a Elementos

```javascript
const bombilla = document.getElementById('bombilla');
const btnEncender = document.getElementById('btnEncender');
const btnApagar = document.getElementById('btnApagar');
```

**¿Qué hace `getElementById`?**
Busca un elemento por su ID:

```
Código HTML:
<div id="bombilla">...</div>

Código JavaScript:
const bombilla = document.getElementById('bombilla');
// Ahora 'bombilla' apunta a ese <div>
```

### Paso 3: Crear Funciones

```javascript
function encenderBombilla() {
    estadoBombilla.encendida = true;
    actualizarUI();
}

function apagarBombilla() {
    estadoBombilla.encendida = false;
    actualizarUI();
}
```

**¿Qué es una función?**
```javascript
function nombreFuncion(parámetro) {
    // Código que se ejecuta
    return resultado;  // (opcional) qué retorna
}

// Llamar la función
nombreFuncion(valor);
```

**En nuestro caso:**
- Sin parámetros (no necesita información)
- Sin return (solo hacen cosas, no retornan nada)

### Paso 4: Actualizar la Interfaz

```javascript
function actualizarUI() {
    if (estadoBombilla.encendida) {
        bombilla.classList.add('encendida');
        textoEstado.textContent = 'Estado: Encendida ✓';
    } else {
        bombilla.classList.remove('encendida');
        textoEstado.textContent = 'Estado: Apagada ✕';
    }
}
```

**Desglose:**

| Línea | Qué Hace |
|-------|----------|
| `if (estadoBombilla.encendida)` | ¿Está encendida? |
| `classList.add('encendida')` | Agregar la clase CSS "encendida" |
| `classList.remove('encendida')` | Quitar la clase CSS "encendida" |
| `textContent = '...'` | Cambiar el texto |

**Conexión HTML ↔ CSS:**
```html
<div id="bombilla" class="bombilla encendida">
    <!-- Ahora tiene ambas clases: "bombilla" y "encendida" -->
</div>
```

CSS entonces aplica:
```css
.bombilla.encendida {
    background: radial-gradient(circle, #FFEB3B, #FFD700);
    box-shadow: 0 0 30px #FFD700;
}
```

### Paso 5: Escuchar Eventos (Event Listeners)

```javascript
btnEncender.addEventListener('click', encenderBombilla);
btnApagar.addEventListener('click', apagarBombilla);
```

**¿Qué es un event listener?**
```
"Escucha" eventos del usuario y ejecuta código:

Usuario hace clic
    ↓
Evento 'click' se dispara
    ↓
JavaScript ejecuta encenderBombilla()
    ↓
Estado cambia a: encendida = true
    ↓
actualizarUI() agrega clase CSS "encendida"
    ↓
CSS aplica estilos dorados y brillo
    ↓
¡Bombilla encendida visualmente!
```

### Flujo Completo de un Click

```
┌──────────────────────────────────────────────┐
│ 1. Usuario hace clic en "Encender"           │
└────────────┬─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────┐
│ 2. JavaScript detecta evento 'click'         │
│    (gracias a addEventListener)              │
└────────────┬─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────┐
│ 3. Se ejecuta encenderBombilla()             │
│    - estadoBombilla.encendida = true         │
│    - Llama actualizarUI()                    │
└────────────┬─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────┐
│ 4. actualizarUI() ejecuta:                   │
│    - bombilla.classList.add('encendida')     │
│    - Cambia el texto del estado              │
└────────────┬─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────┐
│ 5. HTML ahora tiene la clase 'encendida'     │
│    <div class="bombilla encendida">          │
└────────────┬─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────┐
│ 6. CSS aplica estilos de 'encendida'         │
│    - background: dorado                      │
│    - box-shadow: efecto glow                 │
│    - animation: parpadeo                     │
└────────────┬─────────────────────────────────┘
             │
┌────────────▼─────────────────────────────────┐
│ 7. ¡Bombilla encendida! ✨                   │
└──────────────────────────────────────────────┘
```

---

## Cómo Funciona Todo Junto

### Integración HTML → CSS → JavaScript

```
        ┌─────────────┐
        │   Usuario   │
        │   (clickea) │
        └──────┬──────┘
               │
        ┌──────▼──────────────────────────────┐
        │  JavaScript (script.js)              │
        │  - Escucha eventos                   │
        │  - Cambia estado                     │
        │  - Manipula HTML (classList)         │
        └──────┬──────────────────────────────┘
               │
        ┌──────▼──────────────────────────────┐
        │  HTML (index.html)                   │
        │  - Elemento con clases cambiadas     │
        │  - class="bombilla encendida"        │
        └──────┬──────────────────────────────┘
               │
        ┌──────▼──────────────────────────────┐
        │  CSS (styles.css)                    │
        │  - Lee las clases                    │
        │  - Aplica estilos                    │
        │  - Ejecuta animaciones               │
        └──────┬──────────────────────────────┘
               │
        ┌──────▼──────────────────────────────┐
        │  Pantalla                            │
        │  ¡Bombilla encendida visualmente!   │
        └──────────────────────────────────────┘
```

### Responsividad (Mobile Primero)

```css
/* Base: Mobile (320px - 767px) */
.bombilla {
    width: 100px;  /* Pequeña en móvil */
}

/* Tablet (768px - 1023px) */
@media (min-width: 768px) {
    .bombilla {
        width: 150px;  /* Mediana */
    }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
    .bombilla {
        width: 200px;  /* Grande */
    }
}
```

**Resultado:**
```
iPhone (375px)     Tablet (768px)     Desktop (1440px)
┌─────────┐       ┌──────────┐       ┌─────────────┐
│    ●    │       │     ●    │       │       ●      │
│         │       │          │       │              │
└─────────┘       └──────────┘       └─────────────┘
(pequeña)         (mediana)           (grande)
```

---

## Conceptos Clave Explicados

### 1. DOM (Document Object Model)

**¿Qué es?**
Representación de la página HTML como un árbol de objetos que JavaScript puede manipular.

```html
HTML:
<html>
  <body>
    <div id="bombilla"></div>
  </body>
</html>

JavaScript puede:
const bombilla = document.getElementById('bombilla');
bombilla.style.width = '200px';  // Cambiar tamaño
bombilla.classList.add('encendida');  // Agregar clase
```

### 2. Event Loop (Ciclo de Eventos)

```
┌─────────────────────────────────────────┐
│ Ciclo de Eventos de JavaScript          │
└─────────────────────────────────────────┘

1. Usuario hace algo (click, tecla, movimiento)
   ↓
2. JavaScript detecta el evento
   ↓
3. Ejecuta el event listener (función)
   ↓
4. Actualiza el DOM
   ↓
5. Navegador redibuja la pantalla
   ↓
6. Vuelve al paso 1 (espera el siguiente evento)
```

### 3. Clases CSS (Múltiples Estados)

```html
<!-- Estado apagada (clase "encendida" NO presente) -->
<div class="bombilla"></div>

<!-- Estado encendida (clase "encendida" presente) -->
<div class="bombilla encendida"></div>
```

```css
/* Estilos base (SIEMPRE aplican) */
.bombilla {
    width: 150px;
    border-radius: 50%;
    transition: all 0.3s ease;
}

/* Estilos especiales para cuando está encendida */
.bombilla.encendida {
    background: #FFD700;
    box-shadow: 0 0 30px #FFD700;
}
```

### 4. Accesibilidad

```html
<!-- Botón accesible -->
<button id="btnEncender" aria-label="Botón para encender la bombilla">
    ✓ Encender
</button>
```

**Por qué?**
- Personas ciegas usan lectores de pantalla
- `aria-label` describe qué hace el botón
- Mejor experiencia para TODOS

---

## Ejercicios de Práctica

### Ejercicio 1: Cambiar Colores
**Objetivo**: Cambiar el color de la bombilla encendida

**Pasos:**
1. Abre `css/styles.css`
2. Busca: `--color-bombilla-encendida: #FFD700;`
3. Cambia `#FFD700` a otro color (ej: `#FF6B6B` para rojo)
4. Recarga la página (F5)

**Resultado**: La bombilla será roja cuando esté encendida

---

### Ejercicio 2: Cambiar Tamaño
**Objetivo**: Hacer la bombilla más grande

**Pasos:**
1. Abre `css/styles.css`
2. Busca: `--tamaño-bombilla: 150px;`
3. Cambia a: `--tamaño-bombilla: 250px;`
4. Recarga

**Resultado**: Bombilla más grande

---

### Ejercicio 3: Agregar una Función de Toggle
**Objetivo**: Hacer que clickear en la bombilla la encienda/apague

**Pasos:**
1. Abre `js/script.js`
2. Ya está implementado! Busca la sección "Click directo en la bombilla"
3. Intenta hacer click en la bombilla misma

---

### Ejercicio 4: Agregar Sonidos (Desafío)
**Objetivo**: Reproducir un sonido cuando se enciende

**Pasos:**
1. Crea una variable: `const sonido = new Audio('url-a-sonido.mp3');`
2. En `encenderBombilla()`: `sonido.play();`
3. Busca sonidos gratis en Freesound.org

---

### Ejercicio 5: Temporizador Automático (Desafío)
**Objetivo**: La bombilla se apague automáticamente después de 5 segundos

**Pasos:**
```javascript
function encenderBombilla() {
    estadoBombilla.encendida = true;
    actualizarUI();
    
    // Apagar automáticamente después de 5000ms (5 segundos)
    setTimeout(apagarBombilla, 5000);
}
```

---

## Resumen

### Lo Que Aprendiste

✅ **HTML**: Estructura semántica, atributos, meta tags  
✅ **CSS**: Variables, selectores, flexbox, media queries, animaciones  
✅ **JavaScript**: Variables, funciones, event listeners, manipulación del DOM  
✅ **Responsividad**: Mobile-first, breakpoints  
✅ **Buenas prácticas**: Documentación, nombres claros, separación de responsabilidades  

### Pasos Siguientes

1. Modifica el proyecto (colores, textos, funciones)
2. Intenta agregar nuevas funcionalidades
3. Aprende sobre librerías como React o Vue
4. Crea proyectos cada vez más complejos

---

## Recursos Adicionales

### Para Aprender Más

- **MDN Web Docs** (Mozilla): Referencia completa
- **W3Schools**: Tutoriales interactivos
- **CSS-Tricks**: Artículos sobre CSS
- **JavaScript.info**: Tutorial moderno de JS

### Herramientas Útiles

- **DevTools** (F12): Inspector de código en el navegador
- **VS Code**: Editor recomendado
- **Prettier**: Formateador de código

---

## Preguntas Frecuentes

### P: ¿Por qué CSS y JavaScript separados?
R: Separación de responsabilidades:
- HTML = Contenido
- CSS = Presentación  
- JavaScript = Comportamiento

### P: ¿Qué es un media query?
R: Permite aplicar estilos diferentes según el tamaño de pantalla.

### P: ¿Puedo agregar más bombillas?
R: Claro. Copia el HTML de una bombilla y crea nuevas funciones.

### P: ¿Cómo hago funcionar esto en un teléfono real?
R: Sube a un servidor (GitHub Pages, Netlify) o usa ngrok.

---

## Conclusión

Felicidades por llegar hasta aquí. Este proyecto demuestra que **no necesitas frameworks complejos para crear cosas interactivas y hermosas**.

**Lo más importante:**
- Entiende los conceptos fundamentales
- Practica escribiendo código
- Lee código de otros desarrolladores
- Comete errores y aprende de ellos

¡Adelante con tu camino en el desarrollo web! 🚀

