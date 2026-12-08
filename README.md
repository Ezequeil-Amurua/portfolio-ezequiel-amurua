# Portfolio de Ezequiel Amurúa

Portfolio personal estático para presentar perfil profesional, formación, experiencia y proyectos de análisis de datos.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- Sin backend ni base de datos
- Sin framework ni dependencias de ejecución

El proyecto está preparado para GitHub Pages, Netlify o Vercel.

## Ejecutar localmente

Desde la carpeta del proyecto:

```bash
python -m http.server 5500
```

Abrir `http://localhost:5500`.

## Foto de perfil

Colocar una imagen cuadrada en:

`assets/profile/ezequiel-amurua.jpeg`

El sitio la mostrará recortada en formato circular.

## Agregar un proyecto

1. Editar el array `projects` en `script.js`.
2. Definir un nombre, descripción, herramientas, estado y `slug` único.
3. Crear una carpeta de recursos en `assets/projects/<slug>/`.
4. Completar la estructura de la página `projects/project.html` según corresponda.

Estados disponibles:

- `Planificado`
- `En desarrollo`
- `Completado`

La página de detalle usa el parámetro `?project=<slug>` y puede completarse sin modificar el HTML de la página principal.

## Recursos privados o comerciales

No publicar bases originales, precios confidenciales, datos identificables o información interna. Antes de usar datos provenientes de un empleo, confirmar autorización y aplicar anonimización.

## Publicación gratuita

### GitHub Pages

1. Crear un repositorio público en GitHub.
2. Subir esta carpeta al repositorio.
3. Ir a **Settings > Pages**.
4. Seleccionar la rama principal y la carpeta raíz.
5. Guardar y esperar la publicación.

### Netlify

Arrastrar la carpeta del proyecto a Netlify Drop o conectar el repositorio. No requiere configuración de build.

### Vercel

Importar el repositorio desde el panel de Vercel y utilizar configuración de sitio estático sin build.
