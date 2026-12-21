# Clínica Sol Oriente · Nuevo sitio web

Propuesta del nuevo sitio de Clínica Sol Oriente (Melipilla), preparada por Creator Growth.
Es un sitio estático (HTML, CSS y JavaScript, sin servidor ni base de datos), publicado con GitHub Pages.

> **Vista previa.** Mientras sea una propuesta, todas las páginas llevan `noindex` y `robots.txt` bloquea a los buscadores, para que no se confunda con el sitio oficial (clinicasoloriente.cl).

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: agenda por pestañas, accesos rápidos, especialidades, servicios, centros especializados, equipo, testimonios «Yo elijo», convenio, noticias, educación y contacto |
| `especialidades.html` | Consultas médicas: cómo agendar en 3 pasos y las especialidades en tarjetas |
| `equipo.html` | Equipo médico con buscador y filtro por especialidad (`equipo.html?esp=pediatria`) |
| `servicios.html` | Laboratorio, imagenología, procedimientos, kinesiología y resultados en línea |
| `resonancia.html` | Centro de Resonancia Magnética: solicitud por WhatsApp, exámenes y preparación |
| `dolor.html` | Unidad de Tratamiento del Dolor |
| `convenios.html` | Previsión (Fonasa, Isapre, particular) y beneficios Caja Los Andes |
| `nosotros.html` | Quiénes somos, misión, visión, valores y contacto |
| `noticias.html` | Noticias (lista y detalle con `noticias.html?id=...`) |
| `sugerencias.html` | Elegir entre reclamo y felicitación o sugerencia |
| `educacion.html` | Educación en salud: artículos con filtro por tema |
| `articulo.html` | Detalle de un artículo (`articulo.html?id=diabetes-gestacional`), con la profesional que lo validó y su agenda |

El encabezado, el pie de página, los botones fijos y las ventanas (agenda, resultados, médicos derivadores y perfiles) se generan desde `assets/js/site.js`, así que se cambian en un solo lugar.

## Cómo editar el contenido

Casi todo lo que cambia seguido está en **`assets/js/data.js`**:

- **Contacto y enlaces**: teléfonos, WhatsApp, horario, agendas de Salutem y portales de resultados.
- **Especialidades**: nombre, ícono y una línea de descripción.
- **Equipo**: cada profesional es un bloque. Para sumar uno:
  1. Copia un bloque y cambia `id`, `nombre`, `esp` (el `id` de su especialidad), `cargo` y `agenda` (número de su agenda Salutem o el enlace completo).
  2. Agrega `perfil` si quieres mostrar formación, experiencia, enfoque y a quiénes atiende. Solo se muestra lo que esté escrito.
  3. Guarda su foto en `img/equipo/<id>.webp`, en formato vertical 4:5 (560 × 700 px), con el mismo estilo de las demás.
  4. Con `destacado: true` aparece en el carrusel del inicio.
- **Noticias**: la primera de la lista es la más grande en el inicio. Las imágenes van en `img/fotos/`. Usa imágenes livianas (.webp, menos de 300 KB) y, para videos, enlaza a YouTube o Instagram en vez de subir el archivo.
- **Educación en salud**: los artículos están en **`assets/js/articulos.js`** (no en `data.js`). Cada artículo es un bloque con `id`, `categoria`, `titulo`, `bajada`, `fecha`, `lectura`, `especialista` y `cuerpo`. El comentario al inicio del archivo explica los tipos de bloque (párrafo, subtítulo, lista, lista numerada, cita y destacado). Con `especialista.id` igual al `id` del profesional en `data.js`, el artículo muestra su botón de agenda y su perfil.

Los estilos están en `assets/css/styles.css`. Cuando cambies CSS o JS, sube el número `?v=` en las páginas (hoy `?v=4`) para que los navegadores no muestren la versión anterior.

## Sistema visual

El diseño sigue las piezas de la clínica (posts y carruseles de Illustrator, piezas de Canva):

- **Paleta**: azul `#1F40D0`, marino `#1B1F5E`, morado `#4210A6`, lavanda `#EEF0FE`, celeste `#B9C4F7` y naranja `#F39938` como acento. Están como variables al inicio de `styles.css`.
- **Tipografía**: una sola familia, Poppins. Los títulos van en dos pesos, como en los posts: la primera parte en negrita dentro de `<strong>` y el resto en regular. Ejemplo: `<h2><strong>Encuentra</strong> a tu especialista</h2>`.
- **Palabras destacadas en caja**: `<span class="hl">sin salir de Melipilla</span>` (marino) o `hl hl--azul` sobre fondos oscuros.
- **Etiquetas**: `<span class="kicker">` es una píldora azul (blanca sobre fondos oscuros).
- **Viñetas**: `<ul class="checks">` con un punto de color y la primera parte en `<strong>`.
- **Ilustraciones**: `img/ilustraciones/` tiene recortes de los carruseles (laboratorio, rayos X, resonancia, dolor, radiólogos y otras). Cada una conserva el color de fondo del post original, así que se ponen sobre un fondo del mismo color.
- **Cabeceras de página**: `page-hero` (azul), `page-hero--navy`, `page-hero--lav`, `page-hero--lav2` o `page-hero--photo`, con `page-hero__ilu` para la ilustración.
- **Testimonios «Yo elijo»**: portadas en `img/yo-elijo/`. Solo se usan pacientes adultos con consentimiento vigente.

## Formularios

El sitio no tiene servidor, así que los formularios no envían correos por sí solos:

- **Resonancia**: arma el mensaje y lo abre en WhatsApp (+56 9 9066 3631), con la opción de enviarlo por correo a contacto@clinicasoloriente.cl.
- **Reclamos y sugerencias**: enlazan a los formularios del sitio actual.

Para recibir formularios directamente en contacto@clinicasoloriente.cl, se puede conectar un servicio como Formspree o un Apps Script de Google.

## Pasar a producción

1. Quitar `<meta name="robots" content="noindex, nofollow">` de cada página.
2. Borrar `robots.txt` o reemplazarlo por uno que permita indexar.
3. Quitar el aviso naranjo de vista previa en `assets/js/site.js` (línea `preview-note`).
4. Apuntar el dominio clinicasoloriente.cl a GitHub Pages o subir los archivos al hosting actual.

## Ver el sitio en tu computador

```bash
python3 -m http.server 8000
```

Luego abre http://localhost:8000

## Saludo de Navidad 2026 (`navidad/`)

Carta animada (sobre que se abre) para enviar por WhatsApp. Cada persona tiene su link: `navidad/?para=<clave>`.
Las personas y los textos están en `navidad/personas.js`; para agregar a alguien se copia un bloque y se cambia la clave.
Sin `?para=` muestra la versión para todo el equipo. `robots.txt` permite `/navidad/` solo para que WhatsApp muestre la vista previa del link (la página sigue con `noindex`).
