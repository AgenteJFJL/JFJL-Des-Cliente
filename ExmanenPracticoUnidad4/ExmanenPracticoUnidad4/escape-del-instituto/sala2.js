// 0. Recuperamos los datos y comprobamos que se superó la Sala 1
const nombre = localStorage.getItem("nombre");
const instituto = localStorage.getItem("instituto");

if (!nombre || localStorage.getItem("sala1") !== "superada") {
    window.location.href = "sala1.html";
}

// 1. DATOS: un array de objetos (los libros de la biblioteca)
const libros = [
    { titulo: "Don Quijote de la Mancha", posicion: 3, letra: "E", comentario: "Entre las páginas hay un marcapáginas con una letra." },
    { titulo: "Cien años de soledad", posicion: 1, letra: "L", comentario: "Un marcapáginas se cae al abrirlo." },
    { titulo: "Manual de cocina para estudiantes", posicion: null, letra: null, comentario: "Solo tiene recetas de fideos instantáneos 🍜. Ninguna pista." },
    { titulo: "El principito", posicion: 4, letra: "R", comentario: "Hay un marcapáginas con forma de estrella ⭐." },
    { titulo: "Apuntes de Entornos de Desarrollo", posicion: null, letra: null, comentario: "Está lleno de subrayados y un gato dibujado 🐱. Ninguna pista." },
    { titulo: "Platero y yo", posicion: 2, letra: "E", comentario: "Un marcapáginas asoma por el lomo." }
];

const PALABRA_SECRETA = "LEER";

// Cuántos libros tienen pista (filter)
const TOTAL_PISTAS = libros.filter((libro) => libro.letra !== null).length;

// 2. ALMACENES DE PISTAS
const pistas = new Map();            // posición -> letra
const librosRevisados = new Set();   // títulos ya hojeados (sin repetir)

// 3. Buscamos los elementos del HTML
const dialogo = document.getElementById("dialogo");
const estanteria = document.getElementById("estanteria");
const revisados = document.getElementById("revisados");
const pistasEncontradas = document.getElementById("pistas");
const orden = document.getElementById("orden");
const formularioPuerta = document.getElementById("formulario-puerta");
const inputPalabra = document.getElementById("palabra");
const mensajePuerta = document.getElementById("mensaje-puerta");

// 4. Diálogo inicial
dialogo.textContent = `Entras en la biblioteca de ${instituto}, ${nombre}. Doña Rosa, la bibliotecaria, escondió la contraseña de la puerta en marcapáginas repartidos por los libros... y las letras no están en orden.`;

// 5. Dibujamos la estantería ordenada alfabéticamente
//    [...libros] hace una copia: sort() cambia el array y no queremos alterar el original
[...libros]
    .sort((a, b) => a.titulo.localeCompare(b.titulo))
    .forEach((libro) => {
        const boton = document.createElement("button");
        boton.textContent = `📕 ${libro.titulo}`;
        boton.addEventListener("click", () => hojear(libro.titulo));

        const elemento = document.createElement("li");
        elemento.appendChild(boton);
        estanteria.appendChild(elemento);
    });

// 6. Hojear un libro
function hojear(titulo) {
    if (librosRevisados.has(titulo)) {
        dialogo.textContent = `Ya hojeaste "${titulo}", ${nombre}. No hay nada más.`;
        return;
    }
    librosRevisados.add(titulo);

    const libro = libros.find((l) => l.titulo === titulo);
    const { posicion, letra, comentario } = libro;      // desestructuración de un objeto

    if (letra !== null) {
        pistas.set(posicion, letra);
        dialogo.textContent = `${comentario} Dice: letra ${letra}, posición ${posicion}.`;
    } else {
        dialogo.textContent = comentario;
    }

    mostrarEstado();
}

// 7. Mostramos qué llevamos encontrado
function mostrarEstado() {
    revisados.textContent = Array.from(librosRevisados).join(", ");

    const partes = [];
    for (const [posicion, letra] of pistas) {            // desestructuración de cada pareja del Map
        partes.push(`${posicion} → ${letra}`);
    }
    pistasEncontradas.textContent = partes.join(" | ") || "ninguna";
}

// 8. Ordenar las pistas por su posición
function ordenarPistas() {
    if (pistas.size < TOTAL_PISTAS) {
        throw new Error(`Solo tienes ${pistas.size} de ${TOTAL_PISTAS} pistas. Sigue buscando.`);
    }
    const posiciones = Array.from(pistas.keys()).sort((a, b) => a - b);   // claves -> array ordenado
    return posiciones.map((posicion) => pistas.get(posicion)).join(" ");
}

document.getElementById("btn-ordenar").addEventListener("click", () => {
    try {
        orden.textContent = ordenarPistas();
    } catch (error) {
        orden.textContent = error.message;
    }
});

// 9. La puerta
formularioPuerta.addEventListener("submit", (event) => {
    event.preventDefault();

    if (inputPalabra.value.trim().toUpperCase() === PALABRA_SECRETA) {
        localStorage.setItem("sala2", "superada");
        mensajePuerta.textContent = `¡Clic! La puerta se abre. Doña Rosa estaría orgullosa, ${nombre}...`;
        setTimeout(() => {
            window.location.href = "sala3.html";
        }, 1500);
    } else {
        mensajePuerta.textContent = "Nada. La puerta sigue cerrada 🔒";
    }
});

// 10. Reiniciar la sala
document.getElementById("btn-reiniciar").addEventListener("click", () => {
    window.location.reload();
});