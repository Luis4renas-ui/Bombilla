# 📚 README - Proyecto Bombilla Interactiva

## Versión: 1.0
## Fecha de Creación: 06/02/2026
## Última Actualización: 06/02/2026

---

## 🌟 Descripción del Proyecto

**Bombilla Interactiva** es un sitio web moderno y responsivo que permite a los usuarios controlar una bombilla virtual mediante botones intuitivos. El proyecto fue desarrollado usando HTML5, CSS3 y JavaScript puro, demostrando buenas prácticas de desarrollo frontend y una arquitectura limpia y mantenible.

### 🎯 Objetivo Principal
Crear una aplicación web interactiva que simule el encendido y apagado de una bombilla con una interfaz moderna, elegante y completamente responsiva.

---

## 📋 Características Principales

✨ **Interfaz Interactiva**: Botones para encender y apagar la bombilla  
📱 **Responsive Design**: Compatible con móviles, tablets y escritorios  
🎨 **Diseño Moderno**: Colores amigables y estilos elegantes  
⚡ **Sin Dependencias**: Código puro HTML, CSS y JavaScript  
📖 **Bien Documentado**: Comentarios JSDoc y guías técnicas  
✅ **Buenas Prácticas**: Código limpio, eficiente y mantenible  

---

## 🚀 Cómo Usar

### Opción 1: Abrir directamente
1. Descarga o clona este proyecto
2. Abre el archivo `index.html` en tu navegador web
3. ¡Usa los botones para controlar la bombilla!

### Opción 2: Con un servidor local (recomendado)
```bash
# En Windows PowerShell (si tienes Python instalado)
python -m http.server 8000

# O si usas Node.js
npx http-server
```
Luego abre `http://localhost:8000` en tu navegador.

---

## 📁 Estructura del Proyecto

```
Bombilla/
│
├── 📄 index.html                    # Página principal (estructura HTML)
│
├── 📁 css/
│   └── styles.css                  # Estilos CSS (diseño y responsive)
│
├── 📁 js/
│   └── script.js                   # Lógica JavaScript (interactividad)
│
├── 📁 docs/                        # Documentación del proyecto
│   ├── README.md                   # Este archivo (documentación general)
│   ├── REQUERIMIENTOS.md           # Especificaciones funcionales
│   ├── ARQUITECTURA.md             # Diseño arquitectónico
│   ├── PLAN-IMPLEMENTACION.md      # Plan de desarrollo
│   └── GUIA-TECNICA.md            # Guía educativa para aprendices
│
└── 📄 .gitignore                   # (Opcional) Archivos a ignorar en git
```

---

## 🛠️ Stack Tecnológico

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos responsivos y animaciones
- **JavaScript (ES6)**: Lógica interactiva
- **Sin frameworks**: Código vanilla puro

**Compatibilidad**: Chrome, Firefox, Safari, Edge (versiones modernas)

---

## 📱 Responsive Design

El proyecto está optimizado para los siguientes tamaños de pantalla:

| Dispositivo | Ancho | Estado |
|-----------|-------|--------|
| 📱 Mobile | 320px - 767px | ✅ Optimizado |
| 📊 Tablet | 768px - 1023px | ✅ Optimizado |
| 🖥️ Desktop | 1024px+ | ✅ Optimizado |

---

## 📖 Documentación

### Para Usuarios
- 👉 Abre `index.html` en tu navegador y haz clic en los botones

### Para Desarrolladores
- 📖 **`docs/REQUERIMIENTOS.md`**: Lee qué se debe hacer
- 🏗️ **`docs/ARQUITECTURA.md`**: Comprende cómo está estructurado
- 📝 **`docs/PLAN-IMPLEMENTACION.md`**: Mira el plan de desarrollo
- 🎓 **`docs/GUIA-TECNICA.md`**: Aprende cómo funciona el código

---

## 💡 Funcionalidades

### Botón Encender
- Enciende la bombilla
- Cambia la apariencia visual a estado "encendido"
- Efecto de luz dorada/amarilla

### Botón Apagar
- Apaga la bombilla
- Cambia la apariencia visual a estado "apagado"
- Bombilla se muestra oscura y sin brillo

### Visual Interactivo
- Transiciones suaves entre estados
- Efecto glow cuando está encendida
- Sombras y profundidad visual

---

## 🎨 Paleta de Colores

```
🟡 Oro #FFD700              → Bombilla encendida
🟠 Naranja #FFA500          → Acentos y hover
⚪ Gris Claro #F0F0F0        → Fondos
⚫ Gris Oscuro #333333       → Texto principal
🟢 Verde #4CAF50            → Estados activos/confirmación
```

---

## ⚙️ Configuración de Desarrollo

### Requisitos Mínimos
- Navegador web moderno (Chrome 60+, Firefox 55+, Safari 11+)
- Editor de código (VS Code, Sublime Text, etc.)
- Conexión a internet (opcional, para descargar recursos)

### Instalación
No requiere instalación. Solo necesitas los archivos del proyecto.

---

## 🧪 Pruebas

### Pruebas Funcionales
- ✅ Botón "Encender" enciende la bombilla
- ✅ Botón "Apagar" apaga la bombilla
- ✅ Estados visuales cambian correctamente
- ✅ Sin errores en consola del navegador

### Pruebas de Responsividad
- ✅ Se ve bien en móviles (320px, 375px, 425px)
- ✅ Se ve bien en tablets (768px, 1024px)
- ✅ Se ve bien en desktops (1440px, 1920px)

### Pruebas de Compatibilidad
- ✅ Funciona en Chrome
- ✅ Funciona en Firefox
- ✅ Funciona en Safari
- ✅ Funciona en Edge

---

## 🔧 Cómo Modificar

### Cambiar Colores
Edita `css/styles.css` y busca las variables CSS:
```css
:root {
  --color-bombilla-encendida: #FFD700;
  --color-bombilla-apagada: #CCCCCC;
  /* ... más colores */
}
```

### Cambiar Textos
Edita `index.html` y modifica el contenido de los botones:
```html
<button id="btnEncender">Tu nuevo texto</button>
<button id="btnApagar">Tu nuevo texto</button>
```

### Agregar Funcionalidades
Edita `js/script.js` y agrega nuevas funciones:
```javascript
/**
 * Tu nueva función
 * @description Descripción de qué hace
 */
function miNuevaFuncion() {
  // Tu código aquí
}
```

---

## 📚 Guía de Aprendizaje

Si eres principiante en desarrollo web, te recomendamos:

1. 📖 Lee `docs/GUIA-TECNICA.md` para aprender cómo funciona el código
2. 🔍 Abre `index.html` en VS Code y estudia la estructura HTML
3. 🎨 Abre `css/styles.css` y experimenta con los estilos
4. ⚡ Abre `js/script.js` y comprende la lógica JavaScript
5. 💾 Realiza pequeños cambios y observa los resultados

---

## 🐛 Solución de Problemas

### La bombilla no cambia de estado
- Verifica que los archivos CSS y JavaScript estén en las carpetas correctas
- Abre la consola (F12) y busca mensajes de error
- Asegúrate de que JavaScript esté habilitado en tu navegador

### Problemas de responsividad
- Abre DevTools (F12) → Responsive Design Mode (Ctrl+Shift+M)
- Verifica que el viewport meta tag esté en `index.html`
- Prueba en diferentes tamaños de pantalla

### Los estilos no se cargan
- Verifica que la ruta a `css/styles.css` sea correcta en `index.html`
- Intenta refrescar la página (Ctrl+F5)
- Borra el caché del navegador

---

## 🤝 Contribuciones

Si deseas mejorar este proyecto:

1. Haz un fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/mi-mejora`)
3. Commit tus cambios (`git commit -am 'Agrego mi mejora'`)
4. Push a la rama (`git push origin feature/mi-mejora`)
5. Abre un Pull Request

**¡Las contribuciones son bienvenidas!**

---

## 📋 ⚠️ REGLA CRÍTICA DE MANTENIMIENTO

### 🔴 Este README DEBE ser actualizado con CADA cambio del proyecto

Cada vez que realices cualquiera de las siguientes acciones, **actualiza este archivo**:

- ✏️ Modificar la estructura de carpetas
- ✏️ Agregar nuevas funcionalidades
- ✏️ Cambiar la paleta de colores
- ✏️ Actualizar dependencias
- ✏️ Hacer cambios importantes en el código
- ✏️ Agregar nuevas secciones de documentación

**Responsables de mantener actualizado**: Todo miembro del equipo de desarrollo

**Última actualización**: 06/02/2026

---

## 📞 Control de Cambios

| Versión | Fecha | Cambios Realizados |
|---------|-------|---|
| 1.0 | 06/02/2026 | Creación inicial del proyecto |
|     |        |         |
|     |        |         |

---

## ❓ Preguntas Frecuentes

### ¿Necesito Node.js o npm?
No, este proyecto no requiere dependencias externas. Solo necesitas un navegador.

### ¿Puedo usar esto como base para otro proyecto?
¡Claro! Siéntete libre de usar este código como referencia o como punto de partida.

### ¿Dónde puedo aprender más?
Revisa `docs/GUIA-TECNICA.md` para una explicación detallada del código.

### ¿Cómo agrego más bombillas?
Lee `docs/ARQUITECTURA.md` para entender cómo escalar este proyecto.

---

## 📄 Licencia

Este proyecto está disponible bajo la licencia MIT. Siéntete libre de usarlo, modificarlo y distribuirlo.

---

## 👨‍💻 Autor

Proyecto creado el **06/02/2026** como ejemplo de buenas prácticas en desarrollo web frontend.

---

## 🙏 Agradecimientos

Gracias por usar y mejorar este proyecto. ¡Esperamos que te haya sido útil!

---

**¡Disfruta controlando tu bombilla interactiva! 💡**

