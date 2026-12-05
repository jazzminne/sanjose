# Sitio web · Clínica Veterinaria San José (Xpujil, Campeche)

Sitio de una sola página: Inicio, Nosotros, Servicios, Reseñas y Contacto.
Es HTML, CSS y JavaScript sin dependencias: sube la carpeta completa a cualquier hosting (Netlify, Hostinger, GitHub Pages, cPanel).

## Qué editar para cada cliente

| Qué | Dónde |
|---|---|
| WhatsApp, teléfono y mensaje por defecto | `js/main.js`, bloque `CONFIG` |
| Colores y tipografías | `css/estilos.css`, bloque `:root` |
| Nombre, textos, horarios y dirección | `index.html` (busca los comentarios `✏️ EDITA`) |
| Título y descripción para Google | `index.html`, dentro de `<head>` |
| Datos para Google Maps / SEO local | `index.html`, bloque `application/ld+json` |
| Mapa | `index.html`: en Google Maps busca la clínica → Compartir → Insertar un mapa, y pega el `src` en el `<iframe>` |
| Fotos | carpeta `img/`: reemplázalas usando el mismo nombre de archivo |

### Mensajes de WhatsApp por servicio
Cada botón o tarjeta tiene un atributo `data-wa="..."` con el mensaje que se escribe solo en WhatsApp.
Ejemplo: `data-wa="Hola, quiero agendar vacunación"`. Si borras el texto, se usa el mensaje por defecto de `CONFIG`.

### Botones de llamada
Cualquier enlace con `data-tel` marca al número de `CONFIG.telefono`.
Cualquier elemento con `data-tel-texto` muestra `CONFIG.telefonoVisible`.

## Antes de publicar
- Reemplaza las **reseñas de ejemplo** por reseñas reales de Google del cliente.
- Cambia la calificación (4.9) y el número de reseñas por los reales.
- Cambia los "15 años", los servicios y los horarios por los del cliente.
- Pon el enlace real del perfil de Google en "Ver todas las reseñas".
- Pon los enlaces de Instagram y Facebook (hoy apuntan a `#`).
- Lo ideal es usar fotos reales de la clínica, el equipo y sus pacientes.

## Fotos
Las fotos de ejemplo son de Unsplash (licencia gratuita, se pueden usar comercialmente y no requieren atribución).
La foto de portada se muestra en espejo para que la mascota quede del lado derecho; si usas otra foto,
borra la línea `.hero__marco picture { ... transform: scaleX(-1); }` en `css/estilos.css`.
