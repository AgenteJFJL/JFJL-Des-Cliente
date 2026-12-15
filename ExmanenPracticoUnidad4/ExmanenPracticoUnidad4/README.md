EL JUEGOI ES UN ESCAPE DEL ISNTITUTO, ESTILIZADO en su totalidad con CLaude
Escape del instituto

Pequeño juego de escape room hecho con HTML, CSS y JavaScript puro para el examen práctico de la Unidad 4 (Desarrollo web en entorno cliente, 2.º DAW Bilingüe).

Eres un alumno encerrado en tu instituto. Para salir tienes que superar tres salas: la mochila, la biblioteca y el ordenador de la sala de profesores. El estilo visual se inspira en el arte de Bendy and the Ink Machine (mostaza, sepia y negro, con manchas de tinta).

Inspirado en los juegos de inkagames.com.

Cómo ejecutarlo

El proyecto usa módulos de JavaScript (import / export), y los navegadores los bloquean si abres el HTML con doble clic (file://). Hay que servirlo por HTTP:

Abre la carpeta escape-del-instituto en VS Code.
Instala la extensión Live Server y pulsa Go Live.
Se abrirá clay.html, la portada del juego.

Sin extensiones, también vale desde esa carpeta:

python3 -m http.server 8000

y abrir http://localhost:8000/clay.html.

Cómo se juega
Portada (clay.html): escribe tu nombre y apellido (por ejemplo, Juan Aguilar) y el nombre de tu instituto.
Sala 1, la mochila: abre los bolsillos, encuentra la nota cifrada y descífrala para sacar el código de la puerta.
Sala 2, la biblioteca: hojea los libros, junta las letras de las pistas y ordénalas para formar la palabra secreta.
Sala 3, la sala de profesores: inicia sesión en el ordenador del servidor. Tienes un número limitado de intentos, y si lo superas se bloquea.
Si abres la puerta, ganas. El botón Jugar otra vez borra el progreso y vuelve a la portada.

El progreso se guarda en localStorage, y cada sala comprueba que superaste la anterior; si no, te devuelve a ella.

Estructura
Archivo	Qué contiene
clay.html, clay.js	Portada: lee el formulario, separa nombre y apellido y los guarda.
sala1.html, sala1.js	Mochila (objeto con bolsillos anidados) y nota que se clona para descifrarla.
sala2.html, sala2.js	Biblioteca: array de libros, Map de pistas y Set de libros revisados.
sala3.html, sala3.js	Ordenador del servidor: usa la clase Servidor.
ordenador.js	Clase base Ordenador (campos privados y estáticos).
servidor.js	Clase Servidor, que hereda de Ordenador.
clay.css	Estilos de todo el juego (variables CSS, paleta mostaza y tinta).
Requisitos del enunciado y dónde se cumplen
Requisito	Dónde
Sala 1: objeto con propiedades simples, funciones y objetos anidados	mochila en sala1.js
Sala 1: clonar al menos una vez	structuredClone de la nota en sala1.js
Sala 2: al menos 3 métodos de Array	filter, find, sort, forEach, map en sala2.js
Sala 2: Map y Set para las pistas	pistas y librosRevisados en sala2.js
Sala 2: spread, desestructuración y Array.from	sala2.js (y desestructuración también en clay.js)
Sala 3: clase con herencia, miembros privados y estáticos	Ordenador y Servidor
Clases en módulos importados después	import en servidor.js y sala3.js
Manejo de excepciones	try/catch en clay.js, sala2.js y sala3.js
Cambio de pantalla	window.location.href y window.location.reload()
Tecnologías

HTML5, CSS3 y JavaScript (ES6+), sin librerías ni dependencias.

Autor

Jean Franco Juárez Lozano · 2.º curso del grado superior de DAW Bilingüe