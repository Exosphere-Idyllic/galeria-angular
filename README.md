# 🖼️ Galería de Imágenes en Angular

![Angular](https://img.shields.io/badge/Angular-v21.2.4-dd0031?style=flat&logo=angular)

Una moderna galería de imágenes construida en **Angular 21** con **Standalone Components**. Esta aplicación integra una estructura visual limpia, diseñada para cargar, administrar y visualizar imágenes en modo local (CRUD en memoria).

---

## 🎨 Características de Diseño (Reglas UI)

El proyecto respeta un estilo **"Flat Design" estricto** y orgánico que define la identidad visual de la aplicación:

*   **Paleta de Colores Pastel:**
    *   Fondo Principal: `#faf7f2`
    *   Fondo de Tarjetas / Secundario: `#fdfaf6`
    *   Botones Complementarios: `#f1ebd9`
*   **Geometría Recta:** No hay bordes redondeados (`border-radius: 0`) ni tampoco sombras (`box-shadow: none`).
*   **Acentos y Degradados:** Uso exclusivo de un gradiente lineal de naranja a verde pastel (`linear-gradient(90deg, #ffb347 0%, #b0e57c 100%)`) para llamar la atención sobre elementos accionables (Botón Agregar/Eliminar) y detalles de borde superior.
*   **Iconos:** Íconos minimalistas vectorizados en SVG puro incrustados en la vista, sin depender de librerías externas.

---

## 🏗️ Estructura del Aplicativo

### Modelos (`src/app/models/`)
*   **`Image`**: Interfaz TypeScript que define la estructura esencial de una imagen: `id`, `url`, `title` y opcionalmente `description`.

### Componentes (`src/app/components/`)
*   **`image-gallery`**: Componente padre que funge como orquestador. Maneja el arreglo en memoria de todas las imágenes. Conlleva un formulario responsivo gestionado con `FormsModule` (`[(ngModel)]`) que permite agregar nuevas entradas velozmente en modo ejecución.
*   **`image-card`**: Un componente componente de visualización ("presentational") que renderiza la tarjeta independiente. Recibe los datos mediante un `@Input()` moderno y se comunica hacia "arriba" (eliminar recurso) empleando un `@Output() deleteEvent`.
*   **`footer`**: Módulo enfocado únicamente en englobar información de la demostración, créditos y vínculos para anclar visualmente la parte inferior. Comparte el esquema visual global.

### Directorios Locales Especiales
*   `public/Resources/`: Directorio preparado en las pautas modernas de Angular Builder para alojar material estático permanente de la aplicación, como la imagen `Sure Bro.webp`.

---

## 🚀 Despliegue Local Rápido

Para lanzar esta galería en tu máquina para propósitos de prueba de frontend, asegura haber instalado los módulos de nodo con `npm install` (de ser necesario) y luego ejecuta el servidor local de Ángular:

```bash
# Iniciar Servidor de Desarrollo
npm start

# O usando Angular CLI directamente:
ng serve -o
```

Abre tu navegador en `http://localhost:4200`. La recarga en vivo se encargará de actualizar los cambios inmediatamente que modifiques los archivos `.html`, `.css` o `.ts`.

---

## 🛠️ Herramientas de Desarrollo y Testing
Dado que el proyecto fue andamiado de base con Angular CLI:
*   **Build de Producción:** Ejecuta `ng build` para exportar artefactos estáticos compilados en `dist/`.
*   **Unit Testing:** Los pre-test vienen implementados, corren la suite de testeo por medio del runner vitest empleando `ng test`.
