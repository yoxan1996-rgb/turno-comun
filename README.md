# Turno Común

Encuentra horarios de reunión entre ciudades con cambios de horario de verano. Funciona sin conexión.

![Vista de Turno Común con datos de ejemplo](preview.png)

## Cómo usarlo

Descarga el ZIP desde **Code → Download ZIP**, descomprímelo y abre **index.html** en un navegador moderno. No necesitas instalar dependencias.

1. Elige la fecha en la primera ciudad y la duración.
2. Añade entre dos y seis zonas y ajusta las horas de trabajo de cada persona.
3. Copia las opciones. Cada tarjeta incluye la fecha UTC y señala si alguien está en otro día.

Por ejemplo, una reunión a las 09:00 en Tokio en enero puede caer a las 16:00 del día anterior en Los Ángeles.

## Alcance

Usa las zonas horarias de tu navegador y evalúa intervalos de 15 minutos. Los turnos deben terminar en el mismo día local. No consulta calendarios, festivos ni disponibilidad personal.

## Privacidad

Todo el cálculo ocurre en el navegador. La aplicación no usa cookies, analítica ni servicios externos. Si copias el resumen, quedará en tu portapapeles.

## Desarrollo

El cálculo está en `core.js` y la interfaz en `app.js`. Para ejecutar las pruebas con Node.js 22 o posterior usa `node --test test.js`.
