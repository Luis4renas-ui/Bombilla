# Arquitectura - Proyecto Bombilla Interactiva

## Versión: 1.0
## Fecha de Creación: 06/02/2026
## Última Actualización: 06/02/2026

---

## 📐 Visión General de la Arquitectura

Este proyecto sigue una arquitectura simple y limpia basada en **separación de responsabilidades**, dividiendo la aplicación en tres capas bien definidas:

```
┌─────────────────────────────────────┐
│      CAPA DE PRESENTACIÓN (HTML)    │
│    - Estructura y semántica         │
│    - IDs y clases para referencias  │
└────────────────┬────────────────────┘
                 │
┌────────────────▼────────────────────┐
│      CAPA DE ESTILOS (CSS)          │
│    - Diseño responsive              │
│    - Estados visuales               │
│    - Animaciones y transiciones     │
└────────────────┬────────────────────┘
                 │
┌────────────────▼────────────────────┐
│     CAPA DE LÓGICA (JavaScript)     │
│    - Control de estado              │
│    - Manejo de eventos              │
│    - Interactividad                 │
└─────────────────────────────────────┘
```

---

## 📁 Estructura de Archivos

```
Bombilla/
├── index.html              # Estructura HTML principal
├── css/
│   └── styles.css         # Estilos CSS
├── js/
│   └── script.js          # Lógica JavaScript
├── docs/
│   ├── REQUERIMIENTOS.md              # Especificaciones funcionales
│   ├── ARQUITECTURA.md                # Este archivo
│   ├── PLAN-IMPLEMENTACION.md         # Plan de desarrollo
│   ├── GUIA-TECNICA.md               # Explicación técnica educativa
│   └── README.md                      # Documentación general del proyecto
└── index.html             # Página principal
```

---

## 🏗️ Componentes Principales

### 1. **Componente Visual (Bombilla)**
- **Responsabilidad**: Mostrar el estado visual de la bombilla
- **Ubicación**: `index.html` (elementos HTML) + `styles.css` (estilos)
- **Estado**: 
  - `encendida`: Clase CSS que aplica estilos de iluminación
  - `apagada`: Estado por defecto

### 2. **Panel de Control (Botones)**
- **Responsabilidad**: Permitir al usuario interactuar con la bombilla
- **Elementos**:
  - Botón "Encender": Activa la bombilla
  - Botón "Apagar": Desactiva la bombilla
- **Ubicación**: `index.html` + `styles.css`

### 3. **Controlador de Lógica (JavaScript)**
- **Responsabilidad**: Gestionar el estado y responder a eventos
- **Funciones Principales**:
  - `encenderBombilla()`: Cambia el estado a encendido
  - `apagarBombilla()`: Cambia el estado a apagado
  - `actualizarUI()`: Sincroniza la UI con el estado
- **Ubicación**: `js/script.js`

---

## 🔄 Flujo de Datos

```
Usuario hace clic en botón
        ↓
Evento (click) se dispara en JavaScript
        ↓
Función manipuladora (onClick handler)
        ↓
Cambio de estado en JavaScript
        ↓
Actualizar elementos HTML (agregar/remover clases)
        ↓
CSS aplica estilos según las clases
        ↓
Pantalla actualizada con nuevo estado visual
```

---

## 🎯 Patrones de Diseño Utilizados

### Patrón MVC Simplificado
- **Model**: Estado de la bombilla (encendida/apagada)
- **View**: HTML + CSS que representa la bombilla
- **Controller**: JavaScript que gestiona el estado

### Separación de Responsabilidades
- HTML: Solo estructura
- CSS: Solo presentación
- JavaScript: Solo lógica

---

## 🎨 Paleta de Colores

```
Color Primario:    #FFD700 (Oro/Amarillo) - Bombilla encendida
Color Secundario:  #FFA500 (Naranja)      - Acentos
Color Neutro:      #F0F0F0 (Gris claro)   - Fondos
Color Oscuro:      #333333 (Gris oscuro)  - Texto
Color Éxito:       #4CAF50 (Verde)        - Estados activos
```

---

## 📱 Responsividad

### Breakpoints
```css
/* Mobile First Approach */
Base: 320px - 767px   (Mobile)
768px - 1023px         (Tablet)
1024px+                (Desktop)
```

### Estrategia
- Diseño mobile-first
- Media queries para ampliar y ajustar en pantallas más grandes
- Flexbox y Grid para layouts flexibles

---

## 🔐 Consideraciones de Seguridad y Performance

### Seguridad
- No se usan eval() o innerHTML inseguro
- No hay vulnerabilidades XSS
- Código vanilla sin dependencias externas

### Performance
- Sin animaciones pesadas
- Estilos CSS optimizados
- JavaScript eficiente y sin loops innecesarios
- Carga mínima de recursos

---

## 📊 Diagrama de Estados

```
┌─────────────┐
│   APAGADA   │
└──────┬──────┘
       │ click "Encender"
       ▼
┌─────────────┐
│  ENCENDIDA  │
└──────┬──────┘
       │ click "Apagar"
       ▼
┌─────────────┐
│   APAGADA   │
└─────────────┘
```

---

## 🚀 Escalabilidad Futura

Esta arquitectura permite fácilmente:
- Agregar más funcionalidades (timer, automatización)
- Integrar con APIs (control remoto, almacenamiento)
- Agregar más "habitaciones" con múltiples bombillas
- Usar frameworks como React o Vue sin cambios conceptuales

---

## 📝 Notas Importantes

⚠️ **REGLA DE MANTENIMIENTO**: Este documento debe ser actualizado cuando se cambien patrones arquitectónicos, se agreguen nuevos componentes, o se modifique la estructura de carpetas.

---

## 📞 Control de Cambios

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0 | 06/02/2026 | Creación inicial |
|     |        |         |

