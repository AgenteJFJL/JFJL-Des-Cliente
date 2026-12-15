// 0. Recuperamos los datos de la bienvenida
const nombre = localStorage.getItem("nombre");
const apellido = localStorage.getItem("apellido");
const instituto = localStorage.getItem("instituto");

// Si el jugador no pasó por la bienvenida, lo mandamos de vuelta
if (!nombre || !apellido || !instituto) {
    window.location.href = "clay.html";
}

// 1. OBJETO PRINCIPAL: la mochila
const mochila = {
    // Propiedades de tipos simples
    duenio: "Don Anselmo",
    color: "verde",
    libros: 3,
    abierta: false,

    // Propiedad con objetos anidados
    bolsillos: {
        frontal: {
            contenido: "Un bocadillo de tortilla a medio comer 🥪. Huele... sospechoso."
        },
        lateral: {
            contenido: "Un llavero con 17 llaves 🔑. Ninguna abre esta puerta, ya las probó todas."
        },
        secreto: {
            contenido: "Una nota doblada con mucho cuidado 📝",
            nota: {
                texto: ".5037 se atreup al ed ogidóc lE",
                cifrado: true,
                autor: { nombre: "Don Anselmo", cargo: "conserje" }
            }
        }
    },

    // Propiedad con función (método)
    abrirBolsillo(nombreBolsillo) {
        this.abierta = true;
        return this.bolsillos[nombreBolsillo];
    }
};

// 2. Buscamos los elementos del HTML
const dialogo = document.getElementById("dialogo");
const contenido = document.getElementById("contenido");
const zonaNota = document.getElementById("nota");
const notaOriginal = document.getElementById("nota-original");
const notaCopia = document.getElementById("nota-copia");
const formularioPuerta = document.getElementById("formulario-puerta");
const inputCodigo = document.getElementById("codigo");
const mensajePuerta = document.getElementById("mensaje-puerta");

// 3. Diálogo inicial
dialogo.textContent = `Te quedaste dormido en clase, ${nombre} ${apellido}. Al despertar, las puertas de ${instituto} están cerradas... Solo ves la mochila de Don Anselmo, el conserje, sobre una silla.`;

// 4. Abrir un bolsillo
function abrir(nombreBolsillo) {
    const bolsillo = mochila.abrirBolsillo(nombreBolsillo);
    contenido.textContent = bolsillo.contenido;

    if (nombreBolsillo === "secreto") {
        zonaNota.hidden = false;
        notaOriginal.textContent = bolsillo.nota.texto;
        dialogo.textContent = `¡Está escrita al revés, ${nombre}! Mejor trabajo con una copia, por si estropeo la original.`;
    }
}

document.getElementById("btn-frontal").addEventListener("click", () => abrir("frontal"));
document.getElementById("btn-lateral").addEventListener("click", () => abrir("lateral"));
document.getElementById("btn-secreto").addEventListener("click", () => abrir("secreto"));

// 5. Descifrar la nota trabajando con un CLON
function descifrarNota(nota) {
    const copia = structuredClone(nota);                       // clon profundo
    copia.texto = nota.texto.split("").reverse().join("");     // damos la vuelta al texto
    copia.cifrado = false;
    return copia;
}

document.getElementById("btn-descifrar").addEventListener("click", () => {
    const original = mochila.bolsillos.secreto.nota;
    const copia = descifrarNota(original);

    notaCopia.textContent = copia.texto;
    console.log("Original cifrada:", original.cifrado); // true: no se ha tocado
    console.log("Copia cifrada:", copia.cifrado);       // false
});

// 6. La puerta
const CODIGO_CORRECTO = "7305";

formularioPuerta.addEventListener("submit", (event) => {
    event.preventDefault();

    if (inputCodigo.value.trim() === CODIGO_CORRECTO) {
        localStorage.setItem("sala1", "superada");
        mensajePuerta.textContent = `¡Clic! La puerta se abre. Vamos, ${nombre}...`;
        setTimeout(() => {
            window.location.href = "sala2.html";
        }, 1500);
    } else {
        mensajePuerta.textContent = "Nada. La puerta sigue cerrada 🔒";
    }
});

// 7. Reiniciar la sala
document.getElementById("btn-reiniciar").addEventListener("click", () => {
    window.location.reload();
});