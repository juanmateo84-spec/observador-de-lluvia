# Observador de lluvia

App web accesible para las personas observadoras de lluvia del Sistema de Alerta Temprana (SAT) de Chiquimula (Camotán), pensada para personas sordas, ciegas y de baja visión.

Se basa en tres materiales de la Asociación Rompiendo Límites y CBM:
- Guía para el monitoreo climático comunitario (manual del pluviómetro)
- Cuaderno de la persona observadora climática comunitaria, Camotán
- Manual técnico de mantenimiento preventivo del SAT de Chiquimula

## Qué hace
- **Anotar:** probeta dibujada que se llena al anotar, botones grandes (+1, +0.1), suma del agua del vaso protector y 6 tipos de lluvia con pictogramas.
- **Cuaderno:** la hoja del mes igual a la del cuaderno impreso (tabla de días, gráfica de precipitación, leyenda de los 8 tipos y resumen del mes), que se llena sola. Se puede descargar como imagen o imprimir, y tiene una vista en letra grande.
- **Inicio:** la lluvia de hoy, el resumen del mes con gráfica pequeña, los días seguidos anotando y los cuidados pendientes del pluviómetro.
- **Aprender:** 13 lecciones con las páginas ilustradas del manual comunitario (carpeta `img/`), pictogramas, lectura en voz alta y una animación por lección con los dibujos del manual y subtítulos grandes.
- **Técnico:** 9 fichas de mantenimiento y 4 listas de verificación.
- **Red:** pantalla para la UGR y la COLRED. Cada persona observadora copia su código del mes en el Cuaderno ("Mandar mis datos a la red") y lo manda por WhatsApp; la UGR lo pega en Red y ve el total de lluvia de cada comunidad, el día más lluvioso y una alerta roja donde hubo lluvia fuerte. No necesita internet ni cuentas.
- **Avisar:** llamada a CONRED 119, contactos de COLRED, UGR y red de personas observadoras, y un mensaje listo para WhatsApp o mensaje de texto.

## Accesibilidad
- Lectura en voz alta de cada pantalla (síntesis de voz del teléfono), compatible con TalkBack y VoiceOver.
- Letra Atkinson Hyperlegible, tamaño ajustable hasta 200 % y modo de alto contraste (amarillo sobre negro).
- Cada acción se confirma con un aviso visual grande y vibración; la alerta de lluvia fuerte (50 mm o más al día) pone la pantalla en rojo.

## Instalar en el celular
En Inicio está el botón **Instalar en el celular**. En Android lo instala directo desde Chrome; en iPhone muestra los pasos (Compartir → Agregar a pantalla de inicio). Una vez instalada, abre como una app y funciona sin internet (`sw.js` guarda los archivos en el teléfono). Al publicar cambios, suba la versión `V` en `sw.js`.

## Uso
Es un solo archivo, `index.html`. Ábralo en el navegador o publíquelo con GitHub Pages (Settings → Pages → rama `main`, carpeta raíz). Sin conexión con Claude, los datos se guardan en el propio teléfono.

## Tipos de lluvia
1 Nublado · 2 Llovizna · 3 Lluvia normal · 4 Lluvia fuerte · 5 Lluvia con viento · 6 Lluvia con trueno, aire y granizo · 7 Tormenta tropical · 8 Huracán (los mismos del cuaderno del observador).

## Modo fácil (para personas con poca experiencia en tecnología)

- La primera vez, la app da la bienvenida: ajusta la letra, pregunta si quiere voz, pide nombre y comunidad, y hace una práctica que no se guarda.
- Inicio con 3 botones grandes: Anotar la lluvia, Mi cuaderno y Avisar. Lo demás está en "Más".
- Anotar va paso a paso: ¿Hay agua?, ¿Cuánto marca?, ¿Qué tipo de lluvia?, ¿Está bien?
- Quien ayuda (UGR, COLRED, red) puede ver todas las pantallas desde Más → "Ver todas las pantallas", o volver al modo fácil en Ajustes.
- Hoja de pasos para imprimir: `hoja-pasos.html`.
